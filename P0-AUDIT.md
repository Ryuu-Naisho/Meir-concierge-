# Meir Concierge P0 audit — Dec 29, 2026

Scope approved by Wilhelm Dec 29, 2026: implement both P0s, no spend.
Concierge only in this repo. No posting, outreach, account changes, campaign
or budget changes. MLIB FIT tracking is a separate brand/pixel and is not
touched here.

## AI Search P0 — verified Dec 29, 2026

- https://concierge.mlib.app/ returns 200. http:// redirects 301 to https.
- robots.txt and sitemap.xml return 200. Homepage is indexable HTML,
  canonical https://concierge.mlib.app/, 3 request buttons to the Jotform.
- Jotform 263603134825050 returns 200. Public form labels now show
  City *, ZIP code *, Name *, Phone Number *, Email * (Amber's required-field
  fix verified on the public form Dec 29, 2026).
- Baseline search Dec 29, 2026: branded query "Meir Concierge Loudoun County
  in-home technology help" did not return concierge.mlib.app in the top
  results; unbranded Ashburn query returned local competitors (Senior
  TechAssist, Sync3, Techs On Site, DMV Senior Tech Support). No ranking is
  promised; this is the baseline to measure against.

### Shipped in code

- Homepage title set to the brief's suggested title:
  "In-Home Technology Help in Loudoun County, VA | Meir Concierge".
- Robots meta, Twitter card meta added. Canonical and OG kept.
- JSON-LD rebuilt as a graph: Organization (#business, parent Meir
  Technologies LLC, 12-town areaServed, no street address), WebSite,
  WebPage, Service with OfferCatalog of all 10 services at visible USD
  prices. No ratings, reviews, hours, phone, or sameAs invented.
- robots.txt explicitly allows Googlebot, Bingbot, OAI-SearchBot,
  PerplexityBot, plus all other agents. Sitemap lists homepage + privacy.
- llms.txt added with factual services, prices, towns, and links.
- privacy.html added (plain language, linked in footer).

### Blocked / owner taps (no account changes made)

- Google Search Console: needs a dedicated concierge.mlib.app property
  verified by Wilhelm/Amber, then sitemap submission and index inspection.
- Bing Webmaster Tools: same, plus IndexNow key if they want it enabled.
- Google Business Profile: parent Meir Technologies profile exists but is
  unverified (Verify Later, Dec 13, 2026). Resolve overlap before claiming a
  Concierge service-area profile. Needs verified hours/contact and
  operational-readiness confirmation. No listing created or changed.
- Bing Places / Apple Business Connect / Yelp / Facebook / LinkedIn:
  not claimed or changed; needs approved access and verified facts.
- AI prompt benchmark (10 prompts x 4 platforms): not run; needs fresh
  sessions on each platform. Baseline web search above stands in for now.
- Operational gate still open: insurance/requirements, appointment
  capacity, remote-support process. Site copy does not claim them.

## Ads tracking P0 — pixel set Dec 29, 2026, awaiting form redirect + event attach

- tracking.js: dedicated Concierge Pixel ID 7DBkud15gUtjf8HhQJzNQo set Dec 29,
  2026 from Amber/OpenAI email. Consent defaults false before init; banner
  shows once; no measure event on homepage, none on thank-you without
  consent, exactly one lead_created on thank-you with consent granted.
  Verified by local mock test Dec 29, 2026.
- When a Pixel ID is set: consent defaults false before init, a plain
  Allow/Decline banner shows once, decline deletes measurement cookies via
  oaiq consent false, and nothing fires before consent.
- lead_created (customer_action) fires only from thank-you.html
  (data-lead-confirmed), never on CTA clicks, with a stable per-session
  event_id so refresh does not double-count. No form answers, names, emails,
  phone numbers, addresses, or device details are sent.
- thank-you.html is noindex. To activate end to end, Amber sets the Jotform
  thank-you redirect to https://concierge.mlib.app/thank-you.html so only an
  accepted submission reaches it. Until then the page is unreachable from
  the form and no lead can fire.
- No CAPI server code: this is a static GitHub Pages site with no backend,
  and the form is hosted by Jotform. Server confirmation would need a
  Jotform webhook to a trusted endpoint plus an account-specific CAPI key
  in secrets. Not built; do not put a CAPI key in frontend code.

### Activation checklist (owner/Amber, in order)

1. DONE Dec 29, 2026: dedicated Concierge pixel created by Amber
   (7DBkud15gUtjf8HhQJzNQo). Never reuse the FIT pixel.
2. DONE Dec 29, 2026: Pixel ID set in tracking.js and deployed; consent
   gate verified locally. Live banner check still owed in a real browser.
3. Create the lead_created conversion event setting for that source and
   attach it to the existing "Meir Concierge-Loudoun County" campaign.
   Keep click objective, budget, audience, creative unchanged.
4. Amber: Jotform thank-you redirect to /thank-you.html.
5. One controlled test submission with consent allowed; verify one
   lead_created in Event Stream for the Concierge source only, none in FIT.
6. Only then consider CAPI/webhook work. No spend change without approval.

## Rollback

Revert the P0 commit in Ryuu-Naisho/Meir-concierge- main and GitHub Pages
redeploys the prior site. tracking.js with an empty PIXEL_ID is inert, so
leaving it in place is also a safe rollback for tracking.
