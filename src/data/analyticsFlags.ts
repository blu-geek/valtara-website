// Vercel Web Analytics stays off until Francis enables it in the Vercel
// dashboard (Project -> Analytics -> Enable) AND sets the env var
// VITE_VERCEL_ANALYTICS=true for Production. Until both happen the script
// URL (/_vercel/insights/script.js) doesn't exist, so loading it would 404.
export const vercelAnalyticsEnabled = import.meta.env.VITE_VERCEL_ANALYTICS === 'true'
