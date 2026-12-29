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

const PAST_PHOTOS = [
  {
    title: "Qantab Private Beach — National Day Camp",
    meta: "Qantab, Muscat · Nov 27, 2026",
    layout: "featured",
    src: "assets/past-qantab-beach.jpg",
    alt: "Poyivaraam Qantab Private Beach Camp poster and night beach campfire"
  },
  {
    title: "Jebel Akhdar She Camp",
    meta: "Jebel Akhdar, Oman · Oct 23, 2026",
    layout: "tall",
    src: "assets/past-jebel-akhdar.jpg",
    alt: "Jebel Akhdar She Camp mountain gathering"
  },
  {
    title: "Desert Strangers Camp — Bidiya",
    meta: "Bidiya, Oman · Nov 13, 2026",
    layout: "standard",
    src: "assets/past-bidiya-desert.jpg",
    alt: "Desert Strangers Camp in Bidiya Oman with desert tent and sunset campfire"
  },
  {
    title: "Bidiya Bonfire & Acoustic Night",
    meta: "Bidiya Sands · Nov 13, 2026",
    layout: "standard",
    src: "assets/past-bidiya-campfire.jpg",
    alt: "Group gathered around a desert campfire playing guitar in Bidiya"
  },
  {
    title: "Muscat Coffee & City Meets",
    meta: "Muscat · Small Group Gatherings",
    layout: "standard",
    src: "assets/hero-group-trip.jpg",
    alt: "Group of people laughing together during a weekend gathering"
  },
  {
    title: "Ghubra Lake Park One-Day Meet-Up",
    meta: "Ghubra Lake Park, Muscat · Dec 25, 2026",
    layout: "featured",
    src: "assets/trip-coorg-camp.jpg",
    alt: "Friends gathered together around warm lights and campfire"
  }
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

/* Render Past Photos */
function renderGallery() {
  const galleryGrid = document.getElementById("gallery-grid");
  if (!galleryGrid) return;

  galleryGrid.innerHTML = PAST_PHOTOS.map(
    (photo, idx) => `
    <figure
      class="gallery-item ${photo.layout}"
      tabindex="0"
      role="button"
      aria-label="View photo: ${photo.title}"
      data-photo-index="${idx}"
    >
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
      <figcaption class="gallery-overlay">
        <span class="gallery-caption-title">${photo.title}</span>
        <span class="gallery-caption-meta">${photo.meta}</span>
      </figcaption>
    </figure>
  `
  ).join("");
}

/* Lightbox */
const lightbox = document.getElementById("photo-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxMeta = document.getElementById("lightbox-meta");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
let activeIndex = 0;

function openLightbox(index) {
  activeIndex = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function updateLightbox() {
  const item = PAST_PHOTOS[activeIndex];
  if (!item) return;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxMeta.textContent = item.meta;
}

function stepLightbox(delta) {
  activeIndex = (activeIndex + delta + PAST_PHOTOS.length) % PAST_PHOTOS.length;
  updateLightbox();
}

document.getElementById("gallery-grid").addEventListener("click", (e) => {
  const card = e.target.closest("[data-photo-index]");
  if (card) openLightbox(Number(card.dataset.photoIndex));
});

document.getElementById("gallery-grid").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest("[data-photo-index]");
    if (card) {
      e.preventDefault();
      openLightbox(Number(card.dataset.photoIndex));
    }
  }
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.hidden) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  }
});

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
renderGallery();
