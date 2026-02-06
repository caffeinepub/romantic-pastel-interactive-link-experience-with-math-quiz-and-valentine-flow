# Specification

## Summary
**Goal:** Deliver a mobile-first, single-page, shareable Valentine-themed interactive flow with a kid-style maths quiz, an excitement gate, a playful Yes/No proposal interaction, and a final celebration—no login required.

**Planned changes:**
- Build a client-side multi-step flow: Landing → 5-question maths MCQ quiz (one per slide) → excitement level gate → Valentine proposal → final celebration, with smooth transitions and restartability on refresh.
- Implement the Landing screen with pastel background, floating hearts, centered teddy couple GIF, sparkly animated greeting text, and a “Let’s Go 💕→” CTA advancing to quiz Q1.
- Implement the 5 quiz slides with persistent floating hearts background, rounded kid-style card UI, four rounded options (A–D), progress indicator (1/5…5/5), and distinct teddy couple GIF per question.
- Enforce quiz logic: must select the correct answer to advance; correct triggers heart/confetti animation then moves forward; incorrect shows “try again” feedback without advancing.
- Implement excitement level gate with hugging teddy GIF, exact prompt text and option labels, and teasing “Hehe nope 😜 Try again!” until “♾️%” is selected.
- Implement proposal screen with dramatic reveal of exact proposal text (“WILL YOU BE MY VALENTINE MY D²?”), exploding hearts effect, and “Yes 💖” / “No 😈” buttons.
- Implement “No 😈” behavior to repeatedly grow “Yes 💖” and shrink “No 😈” with a playful “Are you sureee? 🥺” prompt until “Yes” dominates; “Yes 💖” transitions to celebration.
- Implement final celebration screen with floating hearts + confetti, hugging teddy couple GIF, and exact big pink text message, with smooth transition from proposal.
- Apply a cohesive cute pastel romantic theme across all screens (not predominantly blue/purple), with rounded components, soft shadows, and playful micro-interactions.
- Add and reference all required static assets from `frontend/public/assets/generated` (no backend image serving).

**User-visible outcome:** Opening the link shows a pastel romantic landing page that leads through a 5-question maths quiz, an excitement selection gate, a playful Valentine proposal interaction, and a final animated celebration screen with themed visuals and GIFs.
