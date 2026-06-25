import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Two modes:
//  - `npm run dev`            → demo playground (index.html → src/demo/main.tsx)
//  - `npm run build`          → library bundle (dist/mobile-previewer.js + .css + types)
//
// Library mode is gated on BUILD_LIB=1 (set in the build script) so the dev
// server keeps the regular Vite HTML-entry behavior.
export default defineConfig(({ command }) => {
  const isLibBuild = command === 'build'

  if (!isLibBuild) {
    return {
      plugins: [react()],
      server: { port: 5173 },
    }
  }

  return {
    plugins: [
      react(),
      dts({
        include: ['src/index.ts', 'src/**/*.ts', 'src/**/*.tsx'],
        exclude: ['src/demo/**', '**/*.test.*'],
        rollupTypes: true,
      }),
    ],
    build: {
      lib: {
        entry: path.resolve(__dirname, 'src/index.ts'),
        name: 'MobilePreviewer',
        formats: ['es'],
        fileName: () => 'mobile-previewer.js',
        cssFileName: 'mobile-previewer',
      },
      rollupOptions: {
        external: ['react', 'react-dom', 'react/jsx-runtime'],
        output: {
          globals: {
            react: 'React',
            'react-dom': 'ReactDOM',
            'react/jsx-runtime': 'jsxRuntime',
          },
        },
      },
      sourcemap: true,
      emptyOutDir: true,
    },
  }
})
