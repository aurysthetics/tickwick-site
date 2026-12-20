# tickwick.app (GitHub Pages)

The site of tickwick.app. Plain static HTML, no build step:

| Path | File | What |
| --- | --- | --- |
| `/` | `index.html` | The landing page (Dec 20, design chat): dusk hero, the villagers, how it works, letters / friends / Gazette, Free vs Village Pass, privacy promise. |
| `/support` | `support/index.html` | Help page, the App Store listing's Support URL. |
| `/privacy` | `privacy/index.html` | Privacy policy (spec 11.3). Kept in step with `docs/app-privacy.md` and `App/PrivacyInfo.xcprivacy`. |
| `/i/<CODE>` and any unknown path | `404.html` | GitHub Pages serves it for every unknown path: the friend invite for `/i/<CODE>` (spec 09; with the app installed iOS opens "Add a friend" instead), otherwise "This page isn't here". |
| | `.well-known/apple-app-site-association` | Universal links `/i/*` → the app. |
| | `assets/site.css`, `assets/site.js` | Shared header, footer, cards, buttons, villager balls. Every page uses them. |
| | `assets/fonts/` | Fredoka and Nunito, self-hosted (woff2 subsets of `Resources/Fonts`, OFL): the site loads nothing from other hosts (see the privacy page, "This website"). |
| | `assets/art/` | SVGs copied from `design/exports/` (villagers, houses, lanterns, app icon). Never draw new art here: copy from the exports. |
| | `assets/screens/` | App screenshots (WebP, 603 × 1311) from `docs/screenshots/` (14.1, 12.2, 8.1, 8.3, 8b.1). Swap them for the richer App Store captures when those are recaptured. |

Every page has the same header (Tickwick, Villagers, Village Pass, Help) and footer (Help, Privacy, Terms of Use, contact, publisher). Header and footer are copied in each HTML file: change them everywhere at once.

## App Store button

Until the app is live, every store button reads "Coming soon on the App Store" (`<span data-store>`). On release day, set `APP_STORE_URL` in `assets/site.js` to the app's link (`https://apps.apple.com/app/id…`): every button becomes a link. Apple's marketing guidelines ask for its official "Download on the App Store" badge for App Store links: download it from Apple's Marketing Resources (black, English), save it as `assets/art/app-store-badge.svg`, and put it in place of the button text at the same time.

The app's repo is private, so the site is published from a separate **public** repo,
[aurysthetics/tickwick-site](https://github.com/aurysthetics/tickwick-site), which holds only the content of this
folder. Edit the files here, then run `tools/publish_site.sh`: it copies `site/` there, pushes, and turns GitHub Pages
on (main branch, root) the first time.

Setup (person, once the domain is bought): in aurysthetics/tickwick-site › Settings › Pages, the custom domain
`tickwick.app` (read from `CNAME`) › "Enforce HTTPS" once the certificate is ready. DNS at the registrar:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | `aurysthetics.github.io` |

Check: `curl -sI https://tickwick.app/.well-known/apple-app-site-association` answers 200 over HTTPS, without
redirect (Apple's CDN fetches it; the content type does not matter as long as the body is valid JSON).
