import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import fs from "fs"
import { componentTagger } from "lovable-tagger"

const spaGithubPagesFallback = () => ({
  name: "spa-github-pages-fallback",
  closeBundle() {
    const dist = path.resolve(__dirname, "dist")
    const indexHtml = path.join(dist, "index.html")
    if (!fs.existsSync(indexHtml)) return
    fs.copyFileSync(indexHtml, path.join(dist, "404.html"))
    fs.writeFileSync(path.join(dist, ".nojekyll"), "")
  },
})

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Project site on GitHub Pages: https://<user>.github.io/<repo>/
  base: mode === "development" ? "/" : "/hello-react-playground/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
    mode !== "development" && spaGithubPagesFallback(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  assetsInclude: ["**/*.JPG", "**/*.jpg"],
}))
