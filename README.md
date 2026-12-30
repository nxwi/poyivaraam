# Poyivaraam

**Come as Strangers, Leave as Friends · Oman**

Official website for **Poyivaraam** (`@poyivaraam.com_` · CR NO: 1609915) — a community in Oman for coffee meets, beach nights, desert camps, and group travel open to solo travelers, friends, and families of all ages.

## Live Site

- https://nxwi.github.io/poyivaraam/

## Features

- **Upcoming Events**: Events from `events.json` with live countdown timer, booking status badges (`Open`, `Almost Full`, `Fully Booked`), automatic expiry after the end time, empty-state fallback, and direct `api.whatsapp.com/send` booking links.
- **Community Moments**: Custom-designed WebP Instagram cards (`INSTAGRAM_POSTS` in `script.js`) linked directly to `@poyivaraam.com_` posts without heavy third-party embed scripts.
- **SEO & Social Sharing**: Complete favicon set (`favicon.ico`, `favicon.svg`, `16x16`, `32x32`, `apple-touch-icon.png`), Open Graph & Twitter/X cards (`assets/og-image.jpg` 1200×630), `Organization` JSON-LD, `robots.txt`, `sitemap.xml`, and custom `404.html`.
- **Performance & Accessibility**: WebP assets, `fetchpriority="high"` hero image, lazy-loaded below-the-fold images with explicit dimensions, reduced-motion support, keyboard navigation, and a scroll-to-top button.

## Adding or Changing Events (no code)

1. Open [app.pagescms.org](https://app.pagescms.org), sign in and choose this project.
2. Open **Events**, then add an event or edit an existing one.
3. Fill in the fields and upload one or more posters (portrait, 4:5 works best). Two or more show as a swipeable carousel. Times are Oman time.
4. Press **Save**. The site updates after GitHub Pages rebuilds, usually within a few minutes.

Every event that has not ended is shown: the earliest as a large card with a countdown, the others under **More coming up**. When one ends, it moves to **Past Events** by itself. Do not delete old events. With no upcoming event, visitors see a "Get Notified on WhatsApp" message.

### First-time setup (repository owner, once)

1. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and give it access to this repository only.
2. Open the project, go to **Collaborators**, choose **Invite collaborator** and enter the client's email. They do not need a GitHub account.

## Instagram Post and Follower Counts

The counts come from `stats.json`. Until the automatic update is set up, edit them in Pages CMS under **Instagram counts**.

### Automatic daily update (once)

1. The Instagram account must be a **Business** or **Creator** account.
2. At [developers.facebook.com](https://developers.facebook.com), create an app with the **Instagram API with Instagram Login** product, add the account, and generate its access token.
3. In this repository, open **Settings > Secrets and variables > Actions** and add `INSTAGRAM_TOKEN` with that token.
4. Add a second secret, `SECRETS_PAT`: a GitHub fine-grained token for this repository only, with **Secrets: Read and write**. It saves the renewed Instagram token, which otherwise expires after 60 days. When this GitHub token expires, replace it.
5. Open **Actions > Update Instagram counts > Run workflow** to test it.

## Updating Instagram Cards

Edit `INSTAGRAM_POSTS` at the top of `script.js`: `url`, `thumb` (WebP in `assets/`), `width`, `height`, `title`, `meta` and `alt`.

## Project Structure

```text
├── index.html          # Main landing page with SEO, Open Graph & JSON-LD
├── 404.html            # Custom 404 page
├── styles.css          # Editorial stylesheet & responsive layout
├── script.js           # Event display, Instagram cards, countdown & UX scripts
├── events.json         # Event details (edited through Pages CMS)
├── .pages.yml          # Pages CMS editor form definition
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap for GitHub Pages
├── favicon.*           # Multi-size ico, svg, png & apple-touch-icon
└── assets/             # Photos, logo, og-image.jpg; event posters in assets/events/
```

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Contact

- **Instagram**: [@poyivaraam.com_](https://www.instagram.com/poyivaraam.com_/)
- **WhatsApp**: +968 7128 4722
- **Phone**: +968 7735 4722 · India: +91 79079 79781
- **Email**: asifali@poyivaraam.com
- **CR NO**: 1609915
