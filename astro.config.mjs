import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://celestaadvisory.com',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // Old addresses keep working after launch
  redirects: {
    '/blogs/': '/insights/',
    '/business-tools/': '/tools/',
    '/pitch-deck-design-investors-read/': '/insights/pitch-deck-design-investors-read/',
    '/startup-fundraising-checklist/': '/insights/startup-fundraising-checklist/',
    '/tipsois-strategic-leap-from-vision-to-100k-backing/': '/case-studies/tipsoi/',
    '/fitmates-second-wind-reinventing-the-narrative-to-raise-bigger/': '/case-studies/fitmate/',
    '/from-concept-to-capital-lazychats-investor-ready-transformation/': '/case-studies/lazychat/',
  },
});
