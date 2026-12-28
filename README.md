# Meir Concierge — deployment prep

Status: PREVIEW ONLY. Not deployed, not public. Public launch held until Wilhelm confirms operational readiness.

## Source of truth (pending)
- Reference site: https://meir-concierge.thelaniteam.chatgpt.site
  - Checked 2026-12-28: private, redirects to ChatGPT sign-in ("Meir Concierge | Residential Technology Services"). No content visible without Amber's workspace access.
  - Needed from Amber: make the site public, or export/share full content (pricing packages, services, FAQ, towns, design/images).
- Inquiry form (live, verified 2026-12-28): https://form.jotform.com/263603134825050
  - "Visits start at $195 for up to 60 minutes; we'll confirm scope, final pricing, and availability before scheduling."
  - Loudoun County. Do not include passwords/account numbers/street addresses in the form.

## Known facts used in preview draft
- Name: Meir Concierge. Tagline: Your private technology team.
- Parent: Meir Technologies LLC. 15+ years technology experience.
- Premium residential technology assistance, Loudoun County.
- Transparent pricing, personalized assistance, privacy, patient instruction,
  multiple eligible issues per appointment, no required membership.
- Never describe as pilot/trial/beta/market test anywhere.

## Deploy plan (on Wilhelm's go, after content confirmed)
1. Static site only. No Hetzner prod app touched (FIT/Reach/Torch/AutoRelay untouched).
2. DNS: concierge.mlib.app record in Cloudflare. NOTE: Cloudflare API token invalid 2026-12-28 (9109) — reconnect or Wilhelm tap required.
3. SSL via host (GitHub Pages pattern used by mlib.app / meirtechnologies.com, or Caddy if Wilhelm prefers Hetzner).
4. Add Concierge card to mlib.app homepage (~/workspace/mlib-suite) and Meir Technologies site (~/workspace/meir-technologies-site-cyber).
5. SEO: title/meta, canonical, Open Graph, LocalBusiness JSON-LD (Loudoun County, no street address), sitemap.xml, robots.txt. Remove noindex only at public launch.
6. Verify: all request buttons -> Jotform, mobile/tablet/desktop layout, SSL, sitemap reachable.

## Open items
- [ ] Amber: public link or content export (exact pricing, services, FAQ, towns)
- [ ] Wilhelm/Amber: operational readiness confirmation before public launch
- [ ] Cloudflare reconnect for DNS
- [ ] Confirm contact email/phone to publish (do not use contact@meirtechnologies.com, dead)

## Update 2026-12-28 (brief PDF received)
- Amber's MLIB Integration Brief PDF supplied approved service menu + towns.
  Menu: Home Tech Visit 60/$195, Basic New Device Setup 60/$195,
  Comprehensive Device Setup 75/$249, Basic Wi-Fi 60/$195,
  Comprehensive Home Network Review 90/$295, Home Office 90/$295,
  Cybersecurity & Digital Safety Coaching 60/$195, Private Tech & AI Lesson 60/$195,
  Guided Remote Support (subject to confirmation) 30/$85, additional approved time 30/$95.
  No automatic overruns; equipment/subscriptions/travel separate, agreed in advance.
  Towns: Ashburn, Brambleton, South Riding, Sterling, Leesburg, Aldie, Stone Ridge,
  Broadlands, Lansdowne, Belmont, One Loudoun, Potomac Falls.
  Do not imply confirmed insurance, availability, or guaranteed outcomes.
- index.html rebuilt full from brief (descriptions/FAQ written plain from menu facts,
  original site design/FAQ still unseen). sitemap.xml + robots.txt (preview-disallow) added.
- Verified: no banned words, 3 Jotform links, JSON-LD parses, all prices/towns/services present.
- Homepage cards added LOCALLY, uncommitted: ~/workspace/mlib-suite/index.html (+13),
  ~/workspace/meir-technologies-site-cyber/index.html (+12). Not pushed, not live.
- Still owed before public launch: Amber/Wilhelm review of preview copy/design,
  operational-readiness confirmation, Cloudflare DNS reconnect, hosting/SSL choice,
  remove noindex + robots disallow, push cards, verify live links/mobile.
