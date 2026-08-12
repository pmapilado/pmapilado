import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration.
// base: '/' because this site is meant to be deployed as a GitHub Pages
// "root" site at https://<username>.github.io/ (a repo literally named
// <username>.github.io). If you ever deploy this to a *project* page instead
// (e.g. https://<username>.github.io/personal-website/), change base to
// '/personal-website/' to match the repo name.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
