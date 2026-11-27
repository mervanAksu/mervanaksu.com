# mervanaksu.com

Personal site of Mervan Aksu — write-ups, projects and notes on security operations and software.

Built with [Astro](https://astro.build), hosted on Azure Static Web Apps, DNS on Cloudflare.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
```

Requires Node.js 22 (see `.nvmrc`).

## Writing a new write-up

1. Copy `src/content/writeups/_TEMPLATE.md` to a new file, e.g. `src/content/writeups/rdp-brute-force-homelab.md`.
   The file name becomes the URL: `/writeups/rdp-brute-force-homelab/`.
2. Fill in the front matter. `attack: [T1110]` lights up the matching cell on the home page's ATT&CK coverage map.
3. Put images in `public/images/writeups/<post-name>/` and reference them as `/images/writeups/<post-name>/file.png`.
4. Keep `draft: true` while writing (drafts show up in `npm run dev`, never on the live site). Set `draft: false` to publish.
5. Commit and push to `main` — GitHub Actions builds and deploys the site.
6. On Medium, use **Import a story** with the post's URL so Medium sets the canonical link back to this site, then add the Medium link to the post's `medium:` field.

Never publish write-ups for active HTB machines or running CTFs, and blur IPs, emails and personal data in screenshots.

## Updating the rest of the site

Profile, projects, currently learning, experience, certifications and the coverage map cells all live in `src/data/site.ts`.

Put your CV at `public/cv.pdf`.

## Security

- Strict security headers (CSP, HSTS, etc.) are set in `public/staticwebapp.config.json`. The site ships no JavaScript and no inline styles, so the CSP can stay strict — keep it that way.
- Fonts are self-hosted (no Google Fonts requests, no cookies, no trackers).
- `public/.well-known/security.txt` — update the `Expires` date every year.

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main` and deploys `dist/` to Azure Static Web Apps.
It needs one repository secret: `AZURE_STATIC_WEB_APPS_API_TOKEN` (the deployment token from the Azure portal).
