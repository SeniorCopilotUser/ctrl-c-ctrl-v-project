// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

const basePath = process.env.PUBLIC_BASE_PATH || '/ctrl-c-ctrl-v-project/';

// https://astro.build/config
export default defineConfig({
  site: 'https://SeniorCopilotUser.github.io',

  // Base path from environment variable
  base: basePath,

  devToolbar: {
    enabled: false,
  },

  integrations: [react()],
});