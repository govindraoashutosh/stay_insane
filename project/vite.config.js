import { defineConfig } from "vite";
import { resolve } from "path";

// Multi-page build: each HTML file is its own entry point
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        tips: resolve(__dirname, "tips.html"),
        sample: resolve(__dirname, "sample.html"),
        resume: resolve(__dirname, "resume.html"),
        about: resolve(__dirname, "about.html"),
        contact: resolve(__dirname, "contact.html"),
      },
    },
  },
});
