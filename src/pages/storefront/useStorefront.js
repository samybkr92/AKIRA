import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAkira } from '../../context/AkiraContext';
import { api } from '../../lib/api';
import { INITIAL_PRODUCTS } from '../../data/mockData';
import { ALGERIA_WILAYAS } from '../../data/algeriaWilayas';

export const DEMO_SLUG = 'dzair-tech';
const cache = new Map(); // slug -> Promise<{ store, products }>

const load = (slug, fresh = false) => {
  if (fresh || !cache.has(slug)) {
    const p = api(`public/stores/${encodeURIComponent(slug)}`, { auth: false });
    p.catch(() => cache.delete(slug));
    cache.set(slug, p);
  }
  return cache.get(slug);
};

/**
 * One storefront, wherever its data lives: the sample shop is kept in this browser, every real shop
 * comes from the database through the public API (no sign-in, prices and stock checked on the server).
 */
export function useStorefront() {
  const ctx = useAkira();
  const { storeSlug } = useParams();
  const slug = storeSlug || ctx.user.storeSlug || DEMO_SLUG;
  // The sample shop, or an old demo account kept only in this browser.
  const local = slug === DEMO_SLUG || (!ctx.isLive && ctx.user.storeSlug === slug && !ctx.user.live);
  const [remote, setRemote] = useState({ status: local ? 'demo' : 'loading', store: null, products: [] });

  useEffect(() => {
    if (local) { setRemote({ status: 'demo', store: null, products: [] }); return undefined; }
    let alive = true;
    setRemote((r) => ({ ...r, status: r.store?.slug === slug ? 'ready' : 'loading' }));
    load(slug).then(
      (d) => { if (alive) setRemote({ status: 'ready', store: d.store, products: d.products }); },
      (e) => { if (alive) setRemote({ status: e.status === 404 ? 'missing' : 'error', store: null, products: [] }); },
    );
    return () => { alive = false; };
  }, [slug, local]);

  const refresh = useCallback(() => load(slug, true).then((d) => setRemote({ status: 'ready', store: d.store, products: d.products })), [slug]);

  if (local && ctx.isLive) {
    // A signed-in merchant looking at the sample shop: show it, but never write into their real data.
    return {
      slug,
      status: 'demo',
      name: 'DzAir Tech Store',
      products: INITIAL_PRODUCTS,
      placeOrder: async (data) => {
        const w = ALGERIA_WILAYAS.find((x) => x.code === data.wilayaCode) || ALGERIA_WILAYAS[15];
        const subtotal = data.items.reduce((s, i) => s + i.price * i.qty, 0);
        return { id: 'ORD-DEMO', customerName: data.customerName, total: subtotal + (data.deliveryType === 'Stop-Desk' ? w.stopDeskCost : w.homeCost), deliveryType: data.deliveryType, wilayaCode: w.code, wilayaName: w.name };
      },
      saveCart: () => {},
      refresh: () => Promise.resolve(),
    };
  }
  if (local) {
    return {
      slug,
      status: 'demo',
      name: ctx.user.businessName,
      products: ctx.products,
      placeOrder: async (data) => ctx.placeStorefrontOrder(data),
      saveCart: (payload) => ctx.recordCheckoutEvent('contact_provided', payload),
      refresh: () => Promise.resolve(),
    };
  }
  return {
    slug,
    status: remote.status,
    name: remote.store?.name || '',
    products: remote.products,
    placeOrder: async (data) => {
      const res = await api(`public/stores/${encodeURIComponent(slug)}/orders`, { method: 'POST', auth: false, body: data });
      cache.delete(slug); // stock moved
      return res.order;
    },
    saveCart: (payload) => {
      api(`public/stores/${encodeURIComponent(slug)}/carts`, { method: 'POST', auth: false, body: payload }).catch(() => {});
    },
    refresh,
  };
}
