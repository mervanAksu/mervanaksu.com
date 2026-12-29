# Working on the site

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build
```

Requires Node.js 22 (see `.nvmrc`).

## Publishing a write-up

> The write-ups section is switched off until the first post is ready. To turn it back on:
> rename `src/pages/_writeups/` to `src/pages/writeups/`, put the "Writing" link back in
> `src/components/Header.astro`, and delete the two `/writeups` lines in `public/_redirects`.

1. Copy `src/content/writeups/_TEMPLATE.md` to a new file, e.g. `src/content/writeups/rdp-brute-force-homelab.md`.
   The file name becomes the URL: `/writeups/rdp-brute-force-homelab/`.
2. Fill in the front matter. `attack: [T1110]` lights up the matching cell on the home page's ATT&CK coverage map.
3. Put images in `public/images/writeups/<post-name>/` and reference them as `/images/writeups/<post-name>/file.png`.
4. Keep `draft: true` while writing. Drafts show up in `npm run dev`, never on the live site. Set `draft: false` to publish.
5. Commit and push to `main`. GitHub Actions builds and deploys the site.
6. On Medium, use **Import a story** with the post's URL so Medium sets the canonical link back to this site, then add the Medium link to the post's `medium:` field.

Rules: no write-ups for active HTB machines or running CTFs, and blur IPs, emails and personal data in screenshots.

## Updating the rest of the site

| What | Where |
| --- | --- |
| Profile, projects, learning, experience, certifications | `src/data/site.ts` |
| ATT&CK coverage map cells | `coverage` in `src/data/site.ts` |
| CV | `public/cv.pdf` |
| Security headers | `public/_headers` (Cloudflare) and `wrangler.jsonc` |
| security.txt (renew `Expires` yearly) | `public/.well-known/security.txt` |

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main` and deploys `dist/` to Cloudflare Workers with `wrangler deploy`.
It needs two repository secrets: `CLOUDFLARE_API_TOKEN` (a token with the "Edit Cloudflare Workers" template) and `CLOUDFLARE_ACCOUNT_ID`.
Pull requests get a temporary preview environment that is removed when the PR is closed.
