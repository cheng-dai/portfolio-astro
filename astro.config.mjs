import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from "@astrojs/sitemap";


import vercel from '@astrojs/vercel';


import icon from 'astro-icon';
import products from './src/products.json' with { type: 'json' };

// Product pages are server-rendered, so the sitemap can't discover them.
const productPages = products
  .filter((p) => p.privacy)
  .flatMap((p) => [`https://cheng.build/${p.slug}`, `https://cheng.build/${p.slug}/privacy`]);


export default defineConfig({
  site: 'https://cheng.build',
  vite: {
   plugins: [tailwindcss()],
   server: {
    allowedHosts: true
   }
 },

  
  integrations: [sitemap({ customPages: productPages }), icon()],
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  
});