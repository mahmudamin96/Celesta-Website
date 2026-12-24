# Celesta website

Astro, GSAP (ScrollTrigger, SplitText, Flip), Three.js and Lenis. The finished site is plain static files.

    npm install      first time only
    npm run dev      work on it at http://localhost:4321
    npm run build    create the finished site in dist/
    npm run preview  check the finished site

## Where to change things

- `src/data/site.js`: phone, WhatsApp, form address, video, team, case studies, articles, events, reports, market figures
- `src/data/services.js`: the four service pages
- `src/data/tools.js`: calculators and their formulas
- `src/styles/global.css`: colours, type and layout
- `src/scripts/motion.js`: scroll and page animation. `src/scripts/scenes.js`: 3D scenes

## Before launch

1. Set `phone`, `whatsapp` and `formEndpoint` in `src/data/site.js`. `whatsapp` holds a sample number that reaches nobody, so replace it before launch. Until `formEndpoint` is set, forms open a ready-written email instead of sending.
2. Replace every value in [square brackets].
3. Connect a calendar if bookings should be confirmed automatically. The times shown are not checked against anyone's calendar.
