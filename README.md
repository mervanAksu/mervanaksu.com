# mervanaksu.com

Source code of [mervanaksu.com](https://mervanaksu.com), my personal site where I share write-ups, homelab notes and projects on security operations and software.

The home page has an **ATT&CK coverage map**: every write-up tags the MITRE ATT&CK techniques it investigates, and the matching cells light up automatically. The site grows as I learn.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | [Astro](https://astro.build), static output, zero client-side JavaScript |
| Content | Markdown write-ups in an Astro content collection with a typed schema |
| Hosting | Cloudflare Workers static assets (Free plan) |
| CI/CD | GitHub Actions: build on every pull request, deploy with Wrangler on every push to `main` |
| DNS & email | Cloudflare DNS, Cloudflare Email Routing for `contact@mervanaksu.com` |

## Security

A personal site is a small attack surface, but it is also a good place to practise doing things properly.

- **Strict Content Security Policy.** The site ships no JavaScript and no inline styles, so the CSP can stay at `default-src 'self'` with no `unsafe-inline` exceptions.
- **Hardened headers:** HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, a strict `Referrer-Policy`, a restrictive `Permissions-Policy` and `Cross-Origin-Opener-Policy`.
- **No third parties.** Fonts are self-hosted: no Google Fonts requests, no analytics, no cookies, no trackers.
- **Email authentication.** SPF, DKIM and DMARC records protect the domain against spoofing.
- **Disclosure contact** in [`/.well-known/security.txt`](https://mervanaksu.com/.well-known/security.txt) (RFC 9116).
- **Secrets stay out of the repo.** The only credential, a Cloudflare API token limited to deploying Workers, lives in GitHub Actions secrets.

## Project structure

```text
src/
  content/writeups/   Markdown write-ups (_TEMPLATE.md shows the front matter)
  data/site.ts        profile, projects, learning, experience, certifications
  components/         header, footer, coverage map
  pages/              home, write-up list, write-up page, 404
public/
  _headers                   security and cache headers for Cloudflare
  .well-known/security.txt
docs/WRITING.md       how to run the site locally and publish a write-up
```

## Contact

[contact@mervanaksu.com](mailto:contact@mervanaksu.com) · [LinkedIn](https://www.linkedin.com/in/mervan-aksu-9220831a3) · [GitHub](https://github.com/mervanAksu)
