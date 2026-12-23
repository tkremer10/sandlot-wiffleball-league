# Sandlot Wiffle Ball League website

Static GitHub Pages site for sandlotwiffleballleague.com; no build step. The Cloudflare API and GameCenter are unchanged.

## Where to edit
- `index.html`: homepage, standings, schedule, stats, news and navigation.
- `history.html`, `registration.html`: public history and registration.
- `teams/`: all ten team roster pages. The root team pages are small forwarding pages for existing links.
- `players/player.html`: shared player profile template; forwards from the older root URL including its query string.
- `gamecenter/index.html`: live scorekeeping (unchanged).
- `assets/logos/`: league and club logos, including historical clubs.
- `assets/sponsors/`: sponsor logos.
- `assets/icons/`: PWA and other icon images.
- `assets/js/swl-app.js`: installation button and worker registration.
- `manifest.json`, `swl-app-worker.js`, `favicon.ico`: kept at root for the PWA and browser compatibility.
- `SWL_History_Book_2022-2026.pdf`: retained at root to preserve direct download links.
- `experiments/pickem-test.html`: experimental Pick'em page.
- `legacy/apps-script-gamecenter.html`: old Google Apps Script UI (archived; not the live GameCenter).
- `CNAME`: keep the custom domain unchanged.

## Deploy safely
1. Back up the current repository (the ZIP from GitHub is a snapshot of commit 02e0825c0fe9f9adefb3e55cb2fb8ea1e802f91a).
2. Use a branch to stage the update if possible. Upload the **contents** of the organized ZIP to the same repository root, preserving folder paths. Do not upload the ZIP itself.
3. Overwrite matching files, including root team and player pages; these are intentional redirects. Do not delete original files until the organized website is uploaded and tested.
4. Confirm the homepage, navigation, team rosters, player profile links, history book, registration, PWA and GameCenter all work on the published site. Test Google Sign-In and scorekeeping using your authorized account; do not create a real game just to test.
5. Remove the obsolete root files below from the repository, not their new copies under folders. If uploading in stages, leave them until after successful testing. External bookmarks to old image URLs may no longer load after deleting those copies; keep any externally embedded image you need.
6. Commit the cleanup and verify GitHub Pages.

### Obsolete root files after migration
- `Index.html` → `legacy/apps-script-gamecenter.html`
- `biscuits-logo.png` → `assets/logos/biscuits-logo.png`
- `brew-crew-logo.png` → `assets/logos/brew-crew-logo.png`
- `curveballers-logo.png` → `assets/logos/curveballers-logo.png`
- `favicon.png` → `assets/icons/favicon.png`
- `flamingos-logo.png` → `assets/logos/flamingos-logo.png`
- `hammerheads-logo.png` → `assets/logos/hammerheads-logo.png`
- `hustlers-logo.png` → `assets/logos/hustlers-logo.png`
- `ice-cold-pitchers-logo.png` → `assets/logos/ice-cold-pitchers-logo.png`
- `motor-city-outlaws-logo.png` → `assets/logos/motor-city-outlaws-logo.png`
- `peacocks-logo.png` → `assets/logos/peacocks-logo.png`
- `pigeons-logo.png` → `assets/logos/pigeons-logo.png`
- `searobbers-logo.png` → `assets/logos/searobbers-logo.png`
- `sluggers-logo-web.png` → `assets/logos/sluggers-logo-web.png`
- `swl-app.js` → `assets/js/swl-app.js`
- `swl-apple-touch-icon.png` → `assets/icons/swl-apple-touch-icon.png`
- `swl-icon-192.png` → `assets/icons/swl-icon-192.png`
- `swl-icon-512.png` → `assets/icons/swl-icon-512.png`
- `swl-icon-maskable-192.png` → `assets/icons/swl-icon-maskable-192.png`
- `swl-icon-maskable-512.png` → `assets/icons/swl-icon-maskable-512.png`
- `swl-logo.png` → `assets/logos/swl-logo.png`
- `underdawgz-logo.png` → `assets/logos/underdawgz-logo.png`
- `unifungo-logo.jpg` → `assets/sponsors/unifungo-logo.jpg`
- `vipers-logo.png` → `assets/logos/vipers-logo.png`
 
**Important on Windows:** The original repo had both `Index.html` (old scorekeeper) and `index.html` (homepage). They are distinct on GitHub but not on most Windows filesystems. The organized version preserves the old code in `legacy/apps-script-gamecenter.html`. Remove only the uppercase `Index.html` via the GitHub web interface once the archive is uploaded. Keep lowercase `index.html`. Do not delete either by using a case-insensitive local filename.

## Preview locally
Run `python -m http.server 8000` from this folder and go to http://localhost:8000/ . Pages use root-relative URLs for moved assets. Some third-party services and API calls may not work outside the live domain. Use a normal HTTPS deployment for end-to-end app installation.
