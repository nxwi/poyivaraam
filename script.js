/* ==========================================================================
   Poyivaraam — Simple, Low-Maintenance Data & Lightbox Script
   ========================================================================== */

const UPCOMING_EVENT = {
  title: "Poyivaraam – New Year Night 2027",
  date: "31 December 2026",
  location: "Barka Sawadi, Oman",
  price: "10 OMR",
  poster: "assets/new-year-night-poster.jpg",
  posterAlt: "Poyivaraam New Year Night 2027 official event poster",
  inclusionsPoster: "assets/new-year-night-inclusions.jpg",
  inclusionsAlt:
    "New Year Night 2027 inclusions: Music Night, Dinner, Games, Pool, Surprise Programs, Gifts, Refreshments Areas",
  description:
    "A night full of music, laughter, friendship & unforgettable memories! Come as strangers, celebrate as friends, and welcome 2027 together.",
  inclusions: [
    "Music Night",
    "Delicious Dinner",
    "Fun Games",
    "Pool Activities",
    "Surprise Gifts",
    "Refreshments Areas",
    "Campfire"
  ],
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=96871284722&text=Hi%20Poyivaraam%2C%20I%20would%20like%20to%20book%20New%20Year%20Night%202027%20at%20Barka%20Sawadi!"
};

const INSTAGRAM_POSTS = [
  "https://www.instagram.com/p/DhDC7jmy5dR/",
  "https://www.instagram.com/p/Dgcj38moCYw/",
  "https://www.instagram.com/p/DgHhXNiI9H6/",
  "https://www.instagram.com/p/Df1_trLoW0k/",
  "https://www.instagram.com/p/Dermhbso9I0/"
];

/* Render Upcoming Event */
function renderUpcomingEvent() {
  const container = document.getElementById("upcoming-event-container");
  if (!container) return;

  container.innerHTML = `
    <article class="upcoming-card">
      <div class="upcoming-posters">
        <img src="${UPCOMING_EVENT.poster}" alt="${UPCOMING_EVENT.posterAlt}" loading="lazy" />
        <img src="${UPCOMING_EVENT.inclusionsPoster}" alt="${UPCOMING_EVENT.inclusionsAlt}" loading="lazy" />
      </div>
      <div class="upcoming-body">
        <div class="upcoming-meta">
          <span>${UPCOMING_EVENT.date}</span>
          <span>·</span>
          <span>${UPCOMING_EVENT.location}</span>
        </div>
        <h3 class="upcoming-title">${UPCOMING_EVENT.title}</h3>
        <p class="upcoming-desc">${UPCOMING_EVENT.description}</p>
        <div class="upcoming-inclusions">
          ${UPCOMING_EVENT.inclusions.map((item) => `<span class="inclusion-chip">${item}</span>`).join("")}
        </div>
        <div class="upcoming-footer">
          <div class="upcoming-price">
            <span class="price-value">${UPCOMING_EVENT.price}</span>
            <span class="price-note">per person</span>
          </div>
          <a
            href="${UPCOMING_EVENT.whatsappUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </article>
  `;
}

/* Render Instagram Posts */
function renderInstagramPosts() {
  const grid = document.getElementById("instagram-grid");
  if (!grid) return;

  grid.innerHTML =
    INSTAGRAM_POSTS.map((rawUrl) => {
      const cleanUrl = rawUrl.endsWith("/") ? rawUrl : `${rawUrl}/`;
      const embedUrl = `${cleanUrl}?utm_source=ig_embed&utm_campaign=loading`;

      return `
        <div class="ig-card">
          <blockquote
            class="instagram-media"
            data-instgrm-permalink="${embedUrl}"
            data-instgrm-version="14"
          >
            <a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" class="ig-fallback-link">
              View this post on Instagram (@poyivaraam.com_)
            </a>
          </blockquote>
        </div>
      `;
    }).join("") +
    `
      <a
        href="https://www.instagram.com/poyivaraam.com_/"
        target="_blank"
        rel="noopener noreferrer"
        class="ig-more-card"
      >
        <img src="assets/logo.png" alt="Poyivaraam logo" class="ig-more-avatar" width="64" height="64" />
        <span class="ig-more-handle">@poyivaraam.com_</span>
        <h3 class="ig-more-title">Explore all 182+ posts &amp; reels</h3>
        <p class="ig-more-desc">
          See highlights from 14th Camp, She Camp, Onam, Salalah trips, and upcoming announcements.
        </p>
        <span class="btn btn-primary btn-sm">Open Instagram &rarr;</span>
      </a>
    `;

  if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process();
  }
}

/* Mobile Menu */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

/* Init */
renderUpcomingEvent();
renderInstagramPosts();

window.addEventListener("load", () => {
  if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process();
  }
});
