# Frontend deployment (Vercel)

Import this repository into Vercel with the repository root as the project root and no build command. `vercel.json` maps the site's clean page URLs to the existing HTML files and proxies `/api/*` to the backend.

After creating the backend Vercel project, update the API rewrite in `vercel.json` to the backend's actual production domain if it differs from `https://sellermsukasha-backend.vercel.app`, then redeploy the frontend. The backend's `FRONTEND_URL` environment variable must match this site's exact production origin.

The frontend is static HTML/CSS/JavaScript; API calls use same-origin `/api/...` URLs. The Vercel proxy lets browser session cookies remain first-party.
