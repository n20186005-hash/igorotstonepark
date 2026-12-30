import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

// Kapag may final domain na, dito lamang ito ilalagay.
const site = 'https://igorotstonepark.com';

// Hybrid output: the content pages are prerendered (static) while the
// retired /api/weather endpoint returns 410 on the Cloudflare Worker.
export default defineConfig({
  site: site || undefined,
  output: 'server',
  adapter: cloudflare(),
  integrations: site ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()]
  }
});
