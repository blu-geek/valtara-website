import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Production builds drop `draft: true` articles from src/data/insights.json
// before it's bundled, so unpublished drafts never ship in the public JS.
// `npm run dev` keeps them (getInsight() shows drafts there for review).
// scripts/prerender.mjs reads the JSON from disk and skips drafts itself.
function stripDraftInsights(): Plugin {
  return {
    name: 'strip-draft-insights',
    apply: 'build',
    enforce: 'pre',
    transform(code, id) {
      if (!id.replace(/\\/g, '/').endsWith('/src/data/insights.json')) return
      const insights = JSON.parse(code) as { draft?: boolean }[]
      return {
        code: JSON.stringify(insights.filter((item) => !item.draft)),
        map: null,
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [stripDraftInsights(), react(), tailwindcss()],
  // The SSR bundle (src/entry-server.tsx -> dist-ssr/, used only by
  // scripts/prerender.mjs) doesn't need a second copy of public/.
  build: { copyPublicDir: !isSsrBuild },
}))
