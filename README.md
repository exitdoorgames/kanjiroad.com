# kanjiroad.com

The website for Kanji Road, the iPhone and iPad app for learning kanji along the Tōkaidō. It's plain HTML and CSS
with no build step, ready to host on GitHub Pages.

- `index.html`: the home page
- `support/`, `privacy/`, `credits/`: the support page and privacy policy that App Store Connect asks for, and the credits
  for what the app's screenshots show (the map, stroke order and kanji meanings), which their licenses ask for. Keep
  them to that: the app's own credits are in the app.
- `404.html`: the page GitHub Pages shows for an address that doesn't exist
- `CNAME`: the custom domain, `kanjiroad.com`
- `.nojekyll`: tells GitHub Pages to serve the files as they are
- `assets/`: the stylesheet, images and fonts
- `tools/subset_fonts.py`: cuts Klee One, the app's Japanese font, down to the Japanese characters the pages use
- `assets/js/analytics.js`: PostHog's cookieless analytics (EU), on every page: page views and App Store button taps.
  kanjiroad.com sends to the production project, anywhere else (such as a localhost preview) to the development one.
  In both projects, turn on **Settings › Project › Web analytics › Enable cookieless tracking**, or the events are
  dropped.

## App Store links

The app's App Store ID is `6838562756` (App Store Connect › App Information › Apple ID). It's in the two buttons on
the home page and the `apple-itunes-app` tag, which shows Safari's banner for the app on iPhone and iPad. Until the
app is out, its App Store page doesn't load and the banner doesn't show. The buttons are plain black buttons. Apple asks for its official badge, which you can download from
[Apple's marketing tools](https://tools.applemarketingtools.com) and put in place of the button text.

## Preview

```
python3 -m http.server 8000
```
then open <http://localhost:8000>. The pages use paths from the site's root (`/assets/...`), so opening the files
directly, without a server, won't find the stylesheet.

## Publish on GitHub Pages

1. Create a repository on GitHub (for example `kanjiroad.com`) and push this folder to its `main` branch.
2. In the repository's **Settings › Pages**, set **Source** to **Deploy from a branch**, with `main` and `/ (root)`.
3. Under **Custom domain** there, enter `kanjiroad.com` and save. (The `CNAME` file already says so.)
4. At your domain registrar, add these DNS records for `kanjiroad.com`:

   | Type  | Host  | Value |
   |-------|-------|-------|
   | A     | @     | 185.199.108.153 |
   | A     | @     | 185.199.109.153 |
   | A     | @     | 185.199.110.153 |
   | A     | @     | 185.199.111.153 |
   | AAAA  | @     | 2606:50c0:8000::153 |
   | AAAA  | @     | 2606:50c0:8001::153 |
   | AAAA  | @     | 2606:50c0:8002::153 |
   | AAAA  | @     | 2606:50c0:8003::153 |
   | CNAME | www   | `<your-github-username>.github.io` |

   Remove any other A, AAAA or CNAME records for `@` and `www`, such as a registrar's parking page.
5. Once the DNS check in **Settings › Pages** passes (it can take up to a day), tick **Enforce HTTPS**.
6. It's worth verifying the domain too, in your GitHub account's **Settings › Pages › Add a domain**, so no one else
   can point a GitHub Pages site at it.

Then, in App Store Connect, use `https://kanjiroad.com/support/` as the Support URL,
`https://kanjiroad.com/privacy/` as the Privacy Policy URL, and `https://kanjiroad.com` as the Marketing URL.

## Images

- `assets/img/prints/`: Hiroshige's prints, as WebP, 1100 px across (2000 px for Nihonbashi at the top of the home
  page): `cwebp -q 80 -resize 1100 0 NN.jpg -o assets/img/prints/hoeido-NN.webp`
- `assets/img/screens/`: the app's screenshots, as WebP: the iPad's (`ipad-*.webp`, 1600 px across) for wide windows,
  and the iPhone's (`iphone-*.webp`, 700 px across) for narrow ones:
  `cwebp -q 82 -resize 1600 0 1-journey.png -o ipad-1-journey.webp`.
- `assets/img/icon-*.png`, `apple-touch-icon.png`, `favicon-32.png`: the app icon.
- `assets/img/og-image.jpg`: the picture shown when a link to the site is shared, 1200×630, Nihonbashi.

## Fonts

Japanese is set in Klee One, as in the app (SIL Open Font License 1.1, `assets/fonts/OFL.txt`), cut down to the
characters the pages use, so it's about 15 KB a weight. After adding Japanese to a page, run (with fontTools installed),
giving it the folder with the full fonts, `KleeOne-Regular.ttf` and `KleeOne-SemiBold.ttf` (in the app's `Wakanji/Resources/Fonts`):
```
python3 -I tools/subset_fonts.py <folder with the fonts>
```
English is set in the reader's own serif: New York on Apple devices, then Iowan Old Style, Palatino or Georgia.
