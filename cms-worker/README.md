# Portfolio CMS Backend Worker (100% Free Cloudflare Workers Tier)

Powers the **Username + Password** login and **direct atomic GitHub commits** for `https://portfolio-bvp.web.app/admin` without exposing any password or GitHub token in your browser bundle and without leaving the free Firebase Spark plan.

- **Deployed Worker URL:** `https://portfolio-bvp-cms.pbvimukthi.workers.dev`
- **Health Check:** `https://portfolio-bvp-cms.pbvimukthi.workers.dev/api/health`

## Adding or Updating Encrypted Secrets (Cloudflare Dashboard — Recommended)

1. Open your Worker's **Settings → Variables and Secrets** in the Cloudflare Dashboard.
2. Add (or update) these 4 **Secret** entries (encrypted at rest, never committed to Git):
   - `ADMIN_USERNAME` — your chosen admin login username
   - `ADMIN_PASSWORD` — your chosen strong admin login password
   - `SESSION_SECRET` — any random 32+ character string (signs 12-hour sessions)
   - `GITHUB_TOKEN` — Fine-Grained GitHub PAT scoped ONLY to `pbvimukthi/portfolio-v2` with **Contents: Read and write** (and optionally **Actions: Read-only**)
3. Click **Deploy** to save the secrets.

## Optional CLI Redeploy (if you modify `cms-worker/src/index.ts`)

```powershell
cd cms-worker
npx wrangler login
npx wrangler deploy
```
