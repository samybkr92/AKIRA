import React from 'react';
import { Phone, Printer, RotateCcw, CheckCheck, ShieldCheck } from 'lucide-react';

/**
 * Live fragments of the product, one per module card. They animate with CSS only while the
 * card is on screen (the parent adds .is-live) and rest in their final state otherwise.
 */
export default function ModuleVisual({ index }) {
  switch (index) {
    case 0:
      return (
        <div className="mv mv-score" dir="ltr">
          {[['0770 98 45 12', 94, 'ok'], ['0661 44 82 10', 82, 'ok'], ['0672 11 99 34', 56, 'mid'], ['0555 55 55 55', 12, 'bad']].map(([n, s, k], i) => (
            <div className="mv-row" key={n} style={{ '--i': i }}>
              <span>{n}</span>
              <div className="mv-meter"><i className={`is-${k}`} style={{ '--w': `${s}%` }} /></div>
              <b className={`is-${k}`}>{s}</b>
            </div>
          ))}
          <div className="mv-foot"><ShieldCheck size={13} /> Seuil 70 · 1 numéro bloqué</div>
        </div>
      );
    case 1:
      return (
        <div className="mv mv-chat">
          <p style={{ '--i': 0 }}>Salam, commande ta3ek b 7 300 DA. Nconfirmiw l'adresse ?</p>
          <p className="me" style={{ '--i': 1 }}>Wah, Bab Ezzouar cité 8 mai <CheckCheck size={12} /></p>
          <p className="sys" style={{ '--i': 2 }}>Confirmée · bordereau prêt</p>
        </div>
      );
    case 2:
      return (
        <div className="mv mv-call" dir="ltr">
          <div className="mv-call-ring"><Phone size={20} /></div>
          <div>
            <b>Nadia Bouzid</b>
            <span>Tentative 2 / 3 · rappeler après 17 h</span>
          </div>
          <div className="mv-call-actions"><i>Confirmer</i><i>Injoignable</i><i>Annuler</i></div>
        </div>
      );
    case 3:
      return (
        <div className="mv mv-label-wrap" dir="ltr">
          <div className="mv-printer"><Printer size={15} /> A6 · 24 bordereaux</div>
          <div className="mv-label">
            <div className="mv-label-top"><b>YALIDINE</b><span>16 → 31</span></div>
            <div className="mv-barcode" />
            <div className="mv-label-bot"><span>YAL-DZ-881924</span><span>COD 11 950 DZD</span></div>
          </div>
        </div>
      );
    case 4:
      return (
        <div className="mv mv-returns" dir="ltr">
          {[['Injoignable', 46], ['Refus à la livraison', 31], ['Adresse erronée', 15], ['Autre', 8]].map(([l, v], i) => (
            <div className="mv-bar" key={l} style={{ '--i': i }}>
              <span>{l}</span>
              <div><i style={{ '--w': `${v * 2}%` }} /></div>
              <b>{v}%</b>
            </div>
          ))}
          <div className="mv-foot"><RotateCcw size={13} /> ORD-9845 · inspection · remise en stock</div>
        </div>
      );
    default:
      return (
        <div className="mv mv-ledger" dir="ltr">
          {[['Encaissé Yalidine', '+412 300', ''], ['Encaissé ZR Express', '+268 950', ''], ['Frais de livraison', '−74 200', 'neg'], ['Frais de retour', '−9 900', 'neg']].map(([l, v, k], i) => (
            <div key={l} style={{ '--i': i }}><span>{l}</span><b className={k}>{v}</b></div>
          ))}
          <div className="tot" style={{ '--i': 4 }}><span>Marge nette</span><b>597 150 DZD</b></div>
        </div>
      );
  }
}
