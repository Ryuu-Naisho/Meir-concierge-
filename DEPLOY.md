# Meir Concierge deploy — prepared 2026-12-28, Wilhelm approved prep

Route: GitHub Pages (same as mlib.app / meirtechnologies.com). No Hetzner prod app touched.
Launch files ready in this folder: index.html (indexable), CNAME, sitemap.xml, robots.txt.
Homepage cards committed locally, not pushed: mlib-suite, meir-technologies-site.

## Wilhelm taps (in order)
1. GitHub: create PUBLIC repo `Ryuu-Naisho/meir-concierge` (no README/gitignore/license).
   https://github.com/new  — name: meir-concierge
2. Cloudflare DNS tap: dashboard > mlib.app > DNS > Records > Add record
   - Type: CNAME
   - Name: concierge
   - Target: ryuu-naisho.github.io
   - Proxy status: DNS only (grey cloud)
   - TTL: Auto
   (Cloudflare API token on file is invalid, so this is manual unless reconnected.)
3. Tell Ada "repo and DNS done".

## Ada then does
4. Push this folder to Ryuu-Naisho/meir-concierge main via GitHub API helper.
   If the fine-grained token does not cover the new repo, Wilhelm adds it to the
   token's repository access, or pushes from his machine (one command, Ada supplies).
5. GitHub repo Settings > Pages: source main/root, custom domain concierge.mlib.app,
   wait for certificate, enable Enforce HTTPS.
6. Push homepage cards: mlib-suite + meir-technologies-site main.
7. Verify live: https://concierge.mlib.app 200 + SSL, all 3 Jotform buttons,
   mobile layout, sitemap.xml + robots.txt reachable, cards live on both homepages,
   fit/reach/mlib.app/meirtechnologies.com still 200.
8. Report deployment URL + verification + outstanding items to Wilhelm/Amber.

## Hold line
Public launch only after operational-readiness confirmation. DNS + repo creation
alone do not launch anything customer-facing until step 4-6 run.
