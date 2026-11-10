# Akira landing - design brief

Written before the build, following the `design-taste-frontend` skill and its website flow.

**Design read.** B2B SaaS landing for Algerian cash-on-delivery merchants. Overhaul redesign. Dark, premium product-film language. Practical tone, merchant to merchant.

**Dials.** Variance 7, motion 7, density 4.

**Concept spine: journey and waypoints.** The page is a dispatch map. Algeria is cast as a dark chocolate slab and the delivery network lights up from Algiers to all 58 wilayas as the visitor scrolls. Every chapter of the film is a step an order goes through before it ships.

**Animation mode: animated-website.** Journey shape: single-shot. One continuous crane and pull-back, 90 frames, scrubbed by the scroll (`public/film`). The first 13% plays on arrival so the page is alive before the first scroll.

Journey chapters:
1. Hero. "Livrez les 58 wilayas. Sans les retours." Close on the Algiers hub.
2. "Chaque commande reçoit une note." First routes leave the hub.
3. "Le client confirme sur WhatsApp." The north lights up.
4. "À chaque wilaya, son transporteur." The camera rises, the whole country is connected.

World grammar: one subject (the slab), off-black void, ivory routes, slow steady camera, no text in the footage. Mobile framing: the map is re-centred in the upper 60% of the screen, copy sits below.

**Locked palette.** Off-black `#0b0807`, chocolate `#6b3d24` as the only accent, cocoa `#b08468` for accent text, cream `#f3ece5` for type. Black and chocolate are the owner's brand colours; gold and caramel tones were removed on request.

**Locked type.** Geist for titles and interface, Geist Mono for data, IBM Plex Sans Arabic for Arabic. No serif. Emphasis is colour within the same family.

**Shape rule.** Interactive elements are pills, containers 20px, inputs 12px.

**Section plan** (one layout family each, no eyebrow labels):
1. Scroll film hero (image as canvas, copy left).
2. Wilaya marquee (the only marquee).
3. Statement (large text, read at the pace of the scroll).
4. Product tour (sticky stack of four real app screenshots).
5. Simulator (working tool: phone risk score and return-cost calculator).
6. Pricing (rows, not cards).
7. FAQ (accordion).
8. Closing (last frame of the film, one call to action).

**CTA inventory** (one label per intent):
- Sign up: "Essayer gratuitement" / "Start free" / "جرّب مجاناً". Nav pill, hero pill with rotating arrow disc, pricing text links, featured-plan pill, large closing pill.
- Demo: "Voir la démo". Underlined text link in the hero.
- Plans: "Voir tous les tarifs". Quiet text link.

**Assets.** The film and the four screenshots are produced from this project (the film is rendered in Blender, the screenshots are the real app). No stock imagery, no fake UI built from divs.

**Left out on purpose.** Invented performance statistics and unverified testimonials were removed from the landing page. Add real ones when you have them.
