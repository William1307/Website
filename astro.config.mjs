// Astro configuration.
// WHY static output: the whole site is content + data files; there is no runtime
// backend and no third-party form service. Any static host can serve dist/.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kristoferfauvette.fr',
  output: 'static',
  integrations: [sitemap()],
  // The gallery used to be its own page; it is now section № 04 of the home
  // page. Keep old links working (static output: meta-refresh pages).
  redirects: {
    '/fr/gallery': '/fr/#gallery',
    '/en/gallery': '/en/#gallery',
  },
  // Trailing slashes are normalized so hreflang alternates and the sitemap
  // never emit duplicate URLs for the same page.
  trailingSlash: 'ignore',
  markdown: {
    // Dual Shiki themes: CSS variables emitted per token; global.css flips them
    // with the site's light/dark mechanism (data-theme attr + media query).
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' }, // chosen for contrast on paper
      defaultColor: 'light',
    },
  },
});
