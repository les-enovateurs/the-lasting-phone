
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'


export default defineConfig({
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        minify: 'terser',
        sourcemap: false,
        rollupOptions: {
            output: {
                manualChunks: undefined,
            }
        }
    },
    base: './', // Use relative paths for assets
    server: {
        proxy: {
            '/api': {
                target: 'http://localhost:3008',
                changeOrigin: true
            }
        }
    },
    plugins: [
        viteStaticCopy({
            targets: [
                { src: 'aide-telephone.html', dest: '' },
                // Pages propres à l'association (bio des réseaux, salons) : voir enovateurs/README.md
                { src: ['enovateurs/*.html', 'enovateurs/*.pdf'], dest: '' }
            ]
        })
    ]
})