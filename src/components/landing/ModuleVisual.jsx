import React from 'react';
import { Phone, Printer, RotateCcw, CheckCheck } from 'lucide-react';

/** Small product fragments shown inside each module card of the horizontal gallery. */
export default function ModuleVisual({ index }) {
  switch (index) {
    case 0:
      return (
        <div className="mv mv-score" dir="ltr">
          {[['0770 98 45 12', 94, 'ok'], ['0661 44 82 10', 82, 'ok'], ['0672 11 99 34', 38, 'bad'], ['0555 55 55 55', 12, 'bad']].map(([n, s, k]) => (
            <div className="mv-row" key={n}>
              <span>{n}</span>
              <div className="mv-meter"><i className={`is-${k}`} style={{ width: `${s}%` }} /></div>
              <b className={`is-${k}`}>{s}</b>
            </div>
          ))}
        </div>
      );
    case 1:
      return (
        <div className="mv mv-chat">
          <p>Salam 👋 commande ta3ek b 7 300 DA, nconfirmiw l'adresse ?</p>
          <p className="me">Wah, Bab Ezzouar cité 8 mai <CheckCheck size={12} /></p>
          <p className="sys">Confirmée · bordereau prêt</p>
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
        <div className="mv mv-label" dir="ltr">
          <div className="mv-label-top"><b>YALIDINE</b><span>16 → 31</span></div>
          <div className="mv-barcode" />
          <div className="mv-label-bot"><span>YAL-DZ-881924</span><span>COD 11 950 DZD</span></div>
          <Printer size={16} className="mv-label-ic" />
        </div>
      );
    case 4:
      return (
        <div className="mv mv-returns" dir="ltr">
          {[['Injoignable', 46], ['Refus à la livraison', 31], ['Adresse erronée', 15], ['Autre', 8]].map(([l, v]) => (
            <div className="mv-bar" key={l}>
              <span>{l}</span>
              <div><i style={{ width: `${v * 2}%` }} /></div>
              <b>{v}%</b>
            </div>
          ))}
          <div className="mv-ret-foot"><RotateCcw size={13} /> ORD-9845 · inspection · remise en stock</div>
        </div>
      );
    default:
      return (
        <div className="mv mv-ledger" dir="ltr">
          <div><span>Encaissé Yalidine</span><b>+412 300</b></div>
          <div><span>Encaissé ZR Express</span><b>+268 950</b></div>
          <div><span>Frais de livraison</span><b className="neg">−74 200</b></div>
          <div><span>Frais de retour</span><b className="neg">−9 900</b></div>
          <div className="tot"><span>Marge nette</span><b>597 150 DZD</b></div>
        </div>
      );
  }
}
