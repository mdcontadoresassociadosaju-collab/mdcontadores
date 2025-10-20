import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Otimizações para SEO e performance
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['lucide-react'],
        },
      },
    },
    // Otimização de assets
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    // Garantir que favicon seja copiado
    copyPublicDir: true,
  },
  // Configuração para garantir que arquivos estáticos sejam servidos corretamente
  publicDir: 'public',
  // Otimizações de preview para SEO
  preview: {
    port: 8080,
    host: "::",
  },
}));
