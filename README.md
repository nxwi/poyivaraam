# Poyivaraam

**Come as Strangers, Leave as Friends · Oman**

Official website for **Poyivaraam** (`@poyivaraam.com_` · CR NO: 1609915) — a community in Oman for coffee meets, beach nights, desert camps, and group travel open to solo travelers, friends, and families of all ages.

## Live Sites

- **Production (`main`)**: https://nxwi.github.io/poyivaraam/
- **Preview (`dev`)**: https://nxwi.github.io/poyivaraam/dev/

## Features

- **Upcoming Events**: Single-array configuration (`EVENTS` in `script.js`) with live countdown timer, booking status badges (`Open`, `Almost Full`, `Fully Booked`), automatic expiry handling, empty-state fallback, and direct `api.whatsapp.com/send` booking links.
- **Community Moments**: Custom-designed WebP Instagram cards (`INSTAGRAM_POSTS` in `script.js`) linked directly to `@poyivaraam.com_` posts without heavy third-party embed scripts.
- **SEO & Social Sharing**: Complete favicon set (`favicon.ico`, `favicon.svg`, `16x16`, `32x32`, `apple-touch-icon.png`), Open Graph & Twitter/X cards (`assets/og-image.jpg` 1200×630), `Organization` JSON-LD, `robots.txt`, `sitemap.xml`, and custom `404.html`.
- **Performance & Accessibility**: WebP assets, `fetchpriority="high"` hero image, lazy-loaded below-the-fold images with explicit dimensions, reduced-motion support, keyboard navigation, and a scroll-to-top button.

## Updating Events & Instagram Posts

All dynamic content lives at the top of `script.js`:

- **Events (`EVENTS`)**: Update `title`, `date`, `dateISO` (e.g. `2026-12-31T18:00:00+04:00`), `location`, `price`, `status` (`"Open"`, `"Almost Full"`, or `"Fully Booked"`), `poster`, `inclusions`, and `whatsappUrl`. Events whose `dateISO` has passed are automatically archived.
- **Instagram (`INSTAGRAM_POSTS`)**: Update `url`, `thumb` (WebP in `assets/`), `width`, `height`, `title`, `meta`, and `alt`.

## Project Structure

```text
├── index.html          # Main landing page with SEO, Open Graph & JSON-LD
├── 404.html            # Custom 404 page
├── styles.css          # Editorial stylesheet & responsive layout
├── script.js           # Events, Instagram cards, countdown & UX scripts
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap for GitHub Pages
├── favicon.*           # Multi-size ico, svg, png & apple-touch-icon
└── assets/             # WebP photos, poster, logo & 1200x630 og-image.jpg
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
