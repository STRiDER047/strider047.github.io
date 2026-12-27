# Portfolio fix task — read fully before editing

Project: C:\Users\Admin\Documents\Portfolio-Creative-Fork-v2 (branch portfolio-v2, uncommitted work, do NOT commit/push/merge, do NOT touch main).
Static site: index.html + css/styles.css (currently ?v=30) + js/app.js (currently ?v=28). Vanilla, EN/AR RTL, dark only.

## What happened / current state
The hero is approved and perfect — do not redesign it. The only hero issue is the orb cards' dashed connector beam: it looks great in the Web Prototyping (apps/pink) state because the line is ~98px long, but in other states the cards sit too close to the orb (ai ~2px, frontend ~20px, data hidden by an overlap guard in JS), so the dashed line barely shows.
Below the hero, a prototype override block was appended at the end of css/styles.css (marked "ASTRA PROTOTYPE 2026-12-26 — delete this whole block to revert", plus iter5–iter9 blocks). It restyles Work/Skills/Background/Contact into translucent "dock glass" cards (like the hero bottom dock: rgba(10,9,18,.46) + blur) so the fixed cosmic nebula/starfield shows through while scrolling, gold star-glow language for achievements (#FBBF24/#F59E0B double drop-shadow, matching the existing Background award star), skill-tag hover glow, slimmer nav, dashed orbit rings lighting in accent when an orb card expands. The owner is NOT satisfied with the below-hero background yet — only the hero background is perfect. Keep the direction (nebula descending quietly, no rainbow per-section colors, no cheap glow, no repeating the hero aurora) but improve execution where tasks below say.
Hard rules: never invent/replace the owner's buttons (.text-action.case-action style is his, keep exact). Honest content only, no new claims. Authors of the SJAST paper in paper order only. Verify with screenshots 1440 EN + 390 AR, console clean, no horizontal overflow, reduced-motion safe. Bump cache-buster versions after edits. Stop and report after each numbered task with a screenshot; do not batch silently.

## Task 1 — Hero dashed connector arc (JS, the main fix)
In js/app.js updateConnector: change the straight connector line into a bowed dashed arc.
- index.html: change `<line class="sc-line" x1="0" y1="0" x2="0" y2="0"/>` to `<path class="sc-line" d="" />` (CSS already has fill:none, stroke-width 2.2, dasharray 3 7, double drop-shadow in accent, connector z-index 40).
- Endpoint margins: orb edge +4 instead of +14; chip edge +2 instead of +7; make x1/y1/x2/y2 `let`.
- Replace the overlap guard (hide connector + return) with clamping: x2 = ccx - ux*tc; y2 = ccy - uy*tc.
- Replace the set(connLine,'x1',...) call with: bow = Math.max(72, dist*0.45); midpoint of endpoints; two perpendicular tangent candidates offset by bow; pick the candidate farther from orb center (ocx,ocy) as control point (mx,my); connLine.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`).
- Verify all four orb cards (ai/data/frontend/apps) show a visible dashed arc on hover/focus, EN and AR. Screenshot each state.

## Task 2 — Contact section colors are off
Some contact card colors don't match the rest: leftover per-section accent tints (gold-ish borders from --section-accent) and inconsistent icon/label colors vs the violet/neutral system used in Work/Skills. Audit computed colors of .contact-card borders, .platform-icon, .contact-label, .contact-value in EN+AR; unify to: neutral glass border rgba(255,255,255,.09), violet accent only for hover/email edge, icons muted #948eab → violet on hover. No gold/rose/cyan section tints anywhere below hero. Screenshot before/after.

## Task 3 — First project card: skill badges stack/overlap on hover
In the featured project card (Predictive Modelling of ICU Delirium), the tech badges (Python/Pandas/NumPy/Scikit-learn/XGBoost/SHAP) in the right rail pile on top of each other when hovering/lighting. Find the hover transform/glow rule causing overlap (check badge hover transforms, negative margins, grid rows in .project-footer / .tech-badges), fix so badges keep their layout with only border/glow change on hover, no movement into each other. Screenshot hover state.

## Task 4 — Below-hero background quality pass
Owner: background only perfect in hero. Below hero the nebula must descend luxuriously without repeating hero theme and without washed/rainbow colors. Check: ambient blobs + starfield visibility through glass cards while scrolling, section transitions (no hard seams, no dead black gaps), card transparency consistency across Work/Skills/Background/Contact. Propose ONE adjustment with before/after screenshots and stop for owner verdict before applying further.

Report format per task: what changed (files/lines), screenshot, what remains unverified. Do not claim done without screenshot evidence.

## Owner additions 2026-12-27 00:25 (same priority, do not skip)
### Task 3 expanded — featured card layout + 5th presentation
Badges stack on hover despite large empty space in the featured card. Owner suggestion: move the skill badges to the left column under the description (use the empty space), freeing the right rail. The "★ 5th" rail is currently 7/10 — not bad, definitely improvable. Invent a better presentation for the 5th-place achievement (or pair it with something: certificate link, exhibition facts, GPA/honors context) using the owner's gold star-glow language. Present 2–3 variants as screenshots, owner picks. No flat invented gold, no fake art.
### Task 5 — Laser buttons
The hero laser-border button is the only one of its kind there and may keep moving on its own. Below, every project card repeats the laser button and all of them moving is distracting. Two options, owner decides after seeing both: (1) project-card laser borders animate only on hover/focus, static otherwise; (2) research an alternative button on 21st.dev / HTML Kitchen and similar, with MANY previews — search intelligently, shortlist 4–6 candidates that fit the dark glass/violet system, render each in a real project card screenshot for comparison. Do not replace buttons without owner pick; hero button unchanged either way.
### Task 6 — Background section card 02, Al-Bir inner card tilt
The tilted inner Al-Bir website mock card is nice but the tilt style is unstudied (angle/origin/shadow feel arbitrary, it floats oddly in empty space). Redesign its presentation deliberately: studied tilt or straight with depth, anchored composition, fills the card's empty middle. Screenshot variants.
### Task 7 — Mobile experience audit (overdue)
Full mobile pass 390px AR + EN: hero (orb cards, chips, dock), nav/menu, every section, contact grid, no horizontal overflow, tap targets, RTL mirroring. Astra's quick check 2026-12-27: no overflow at 390, doc ~7906px, but RTL hero shows name order/period placement issues when content is EN-in-RTL and orb sits low with cards scattered. Verify real AR content rendering, fix what breaks, screenshot each section.
