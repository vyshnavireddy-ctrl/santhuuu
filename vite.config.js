import os from 'node:os';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const fileProtocolPlugin = () => ({
  name: 'file-protocol-iife',
  enforce: 'post',
  transformIndexHtml(html) {
    // Convert inlined IIFE module script into a deferred classic script so file:// works everywhere
    return html.replace(/<script type="module" crossorigin>/g, '<script defer>');
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile(), fileProtocolPlugin()],
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
      },
    },
  },
  // Store Vite's dep cache outside OneDrive-synced folder to prevent Windows EPERM locks
  cacheDir: path.join(os.tmpdir(), 'santhuuu-vite-cache'),
});
