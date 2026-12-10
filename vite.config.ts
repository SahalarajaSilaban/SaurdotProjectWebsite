import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Scans `public/media/members/Saurdot 2.0/<Folder>` at dev/build time
 * so any photo dropped into a Gen 2 member folder appears automatically.
 */
function gen2PhotosPlugin(): Plugin {
  const virtualModuleId = 'virtual:gen2-photos';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  return {
    name: 'saurdot-gen2-photos',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
      return null;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return null;
      const baseDir = path.resolve(rootDir, 'public/media/members/Saurdot 2.0');
      const map: Record<string, string[]> = {};
      if (fs.existsSync(baseDir)) {
        for (const folder of fs.readdirSync(baseDir)) {
          const full = path.join(baseDir, folder);
          if (!fs.statSync(full).isDirectory()) continue;
          const files = fs
            .readdirSync(full)
            .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
            .sort()
            .map((f) => encodeURI(`/media/members/Saurdot 2.0/${folder}/${f}`));
          map[folder] = files;
        }
      }
      return `export default ${JSON.stringify(map)};`;
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), gen2PhotosPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
