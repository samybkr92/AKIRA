# Akira landing - design brief

**Design read.** B2B SaaS landing for Algerian cash-on-delivery merchants. Overhaul. Dark, high-energy product language with highlighter accents. Practical tone, merchant to merchant.

**Dials.** Variance 7, motion 8, density 4.

**Concept spine: the dispatch map.** Algeria's 69 wilayas, drawn from real boundaries, become the stage. Every chapter of the scroll is a step an order goes through before it ships.

**Hero mechanic.** A real-time WebGL scene (`mapScene.js`), not a video. It renders at native resolution, starts on a composed frame (the whole country, Algiers pulsing, first routes drawing) and is driven by the scroll:
1. Hero. "Livrez les 69 wilayas. Sans les retours." Map on the right, live order window.
2. "Chaque commande reçoit une note." A scan sweeps north to south, borders turn lime, yellow or coral by risk. Score window counts up.
3. "Le client confirme sur WhatsApp." The network draws from Algiers through regional hubs to every wilaya. Chat window.
4. "À chaque wilaya, son transporteur." Top view, wilayas extrude by delivery rate, borders take the courier colour. Courier window.
5. "Livré. Encaissé. Rapproché." Pull back and orbit, the whole network alive. Cash window.

**Palette.** `#060807` ground, `#d2ff3a` volt lime (one primary accent), `#5fe3ff` cyan, `#ffe45c` yellow and `#ff6b5e` coral only as data states. Surfaces stay dark, colour lives in edges and light.

**Type.** Clash Display 600 for titles, Satoshi 500/700 for text, JetBrains Mono for data. No serif.

**Shape rule.** Interactive elements are pills, containers 20 to 24px, inputs 12px.

**Section plan** (one layout family each, no eyebrow labels): 3D map hero, wilaya marquee (the only one), statement, horizontal module gallery with live fragments, facts strip, sticky stack of real screens, working simulator, pricing rows, accordion, closing on a still of the map.

**CTA inventory.** Sign up: "Essayer gratuitement" (nav pill, hero pill with arrow disc, pricing links, closing pill). Demo: "Voir la démo" (underlined link). Plans: "Voir tous les tarifs".

**Honesty.** No invented performance stats or testimonials. Facts strip uses real figures (69 wilayas, 1 541 communes, 3 couriers, 3 languages). Map delivery rates are labelled as demo data. Map attribution in the footer.
