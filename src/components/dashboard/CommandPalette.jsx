import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CornerDownLeft, ShoppingCart, Sun, Globe, Store } from 'lucide-react';
import { useAkira } from '../../context/AkiraContext';
import { getAppNav } from '../../data/appNav';

/** ⌘K palette: jump to any page, find an order by ref / name / phone, run quick actions. */
export default function CommandPalette({ open, onClose }) {
  const { orders, language, setLanguage, toggleTheme, user } = useAkira();
  const L = (fr, en, ar) => (language === 'ar' ? ar : language === 'en' ? en : fr);
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (open) { setQ(''); setActive(0); }
  }, [open]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const pages = getAppNav(L).flatMap((s) => s.items.map((i) => ({
      id: i.path, icon: i.icon, label: i.label, hint: s.title, group: L('Pages', 'Pages', 'الصفحات'), run: () => navigate(i.path),
    })));
    const actions = [
      { id: 'a-theme', icon: Sun, label: L('Basculer clair / sombre', 'Toggle light / dark', 'تبديل الوضع'), run: toggleTheme },
      { id: 'a-fr', icon: Globe, label: 'Français', run: () => setLanguage('fr') },
      { id: 'a-ar', icon: Globe, label: 'العربية', run: () => setLanguage('ar') },
      { id: 'a-en', icon: Globe, label: 'English', run: () => setLanguage('en') },
      { id: 'a-store', icon: Store, label: L('Ouvrir ma boutique', 'Open my storefront', 'افتح متجري'), run: () => window.open(`/store/${user.storeSlug}`, '_blank') },
    ].map((a) => ({ ...a, group: L('Actions', 'Actions', 'إجراءات') }));
    const ords = orders.map((o) => ({
      id: o.id, icon: ShoppingCart, label: `${o.id} · ${o.customerName}`, hint: `${o.wilayaName} · ${o.total.toLocaleString()} DZD · ${o.phone}`,
      group: L('Commandes', 'Orders', 'الطلبيات'), run: () => navigate(`/dashboard/orders?q=${o.id}`),
    }));
    const match = (r) => `${r.label} ${r.hint || ''}`.toLowerCase().includes(needle);
    if (!needle) return [...pages.slice(0, 7), ...actions.slice(0, 2), ...ords.slice(0, 3)];
    return [...ords.filter(match).slice(0, 6), ...pages.filter(match), ...actions.filter(match)];
  }, [q, orders, language]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => {
    list.current?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const go = (r) => { if (r) { r.run(); onClose(); } };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(results.length - 1, a + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    if (e.key === 'Enter') { e.preventDefault(); go(results[active]); }
    if (e.key === 'Escape') onClose();
  };

  let lastGroup = null;
  return (
    <div className="cmd" onMouseDown={onClose} role="dialog" aria-modal="true">
      <div className="cmd-box ak-glass" onMouseDown={(e) => e.stopPropagation()}>
        <div className="cmd-input">
          <Search size={18} />
          <input ref={input} autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder={L('Commande, client, téléphone, page…', 'Order, customer, phone, page…', 'طلبية، زبون، هاتف، صفحة…')} />
          <kbd>esc</kbd>
        </div>
        <div className="cmd-list" ref={list}>
          {results.length === 0 && <p className="cmd-empty">{L('Aucun résultat.', 'No results.', 'لا نتائج.')}</p>}
          {results.map((r, i) => {
            const Icon = r.icon;
            const head = r.group !== lastGroup ? <div className="cmd-group">{r.group}</div> : null;
            lastGroup = r.group;
            return (
              <React.Fragment key={r.id}>
                {head}
                <button type="button" className={`cmd-item${i === active ? ' is-active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => go(r)}>
                  <Icon size={16} />
                  <span>{r.label}</span>
                  {r.hint && <small>{r.hint}</small>}
                  <CornerDownLeft size={13} className="cmd-enter" />
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
