# tickwick.app (GitHub Pages)

The site of tickwick.app (spec 09): `.well-known/apple-app-site-association` (universal links `/i/*` → the app's
"Add a friend"), the invite page (`404.html`: GitHub Pages serves it for `/i/<CODE>`; `index.html` is the same page),
the privacy page `privacy/index.html` (spec 11.3, served at `tickwick.app/privacy`).

The app's repo is private, so the site is published from a separate **public** repo,
[aurysthetics/tickwick-site](https://github.com/aurysthetics/tickwick-site), which holds only the content of this
folder. Edit the files here, then run `tools/publish_site.sh`: it copies `site/` there, pushes, and turns GitHub Pages
on (main branch, root) the first time.

Until spec 11 there is no public TestFlight link: the invite page shows the code and "Tickwick is in private beta. Ask
your friend for a TestFlight invite." (Writing checklist), without a button.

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
