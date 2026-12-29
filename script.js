/* ==========================================================================
   Poyivaraam — Events, Custom Instagram Cards & UX Script
   ========================================================================== */

/* Easy-to-update Events List (Oman Time UTC+4) */
const EVENTS = [
  {
    title: "Poyivaraam – New Year Night 2027",
    date: "31 December 2026",
    dateISO: "2026-12-31T18:00:00+04:00",
    location: "Barka Sawadi, Oman",
    price: "10 OMR",
    status: "Open", // "Open" | "Almost Full" | "Fully Booked"
    poster: "assets/new-year-night-poster.webp",
    posterWidth: 719,
    posterHeight: 900,
    posterAlt: "Poyivaraam New Year Night 2027 official event poster at Barka Sawadi, Oman",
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
  }
];

/* Single Array of Instagram Posts & Custom Card Metadata */
const INSTAGRAM_POSTS = [
  {
    url: "https://www.instagram.com/p/DhDC7jmy5dR/",
    thumb: "assets/ig-1.webp",
    width: 640,
    height: 360,
    title: "14th Strangers Camp · 1st Anniversary",
    meta: "Camp & Community",
    alt: "Poyivaraam 14th Strangers Camp and 1st Anniversary group celebration"
  },
  {
    url: "https://www.instagram.com/p/Dgcj38moCYw/",
    thumb: "assets/ig-2.webp",
    width: 640,
    height: 480,
    title: "Journeys beyond the destination",
    meta: "Travel · Memories",
    alt: "Poyivaraam travelers enjoying a scenic journey together in Oman"
  },
  {
    url: "https://www.instagram.com/p/DgHhXNiI9H6/",
    thumb: "assets/ig-3.webp",
    width: 640,
    height: 480,
    title: "Random people, real vibes",
    meta: "Meet Strangers",
    alt: "Strangers meeting and sharing laughs at a Poyivaraam hangout"
  },
  {
    url: "https://www.instagram.com/p/Df1_trLoW0k/",
    thumb: "assets/ig-4.webp",
    width: 360,
    height: 640,
    title: "Lantern lights & endless smiles",
    meta: "Night Camp",
    alt: "Evening camp under warm lantern lights with Poyivaraam friends"
  },
  {
    url: "https://www.instagram.com/p/Dermhbso9I0/",
    thumb: "assets/ig-5.webp",
    width: 640,
    height: 360,
    title: "Veendum Poyivaraam Family Koodal",
    meta: "Family Gathering",
    alt: "Poyivaraam Family Koodal community gathering outdoors"
  }
];

/* Helpers */
function getCountdownParts(dateISO) {
  const diff = new Date(dateISO).getTime() - Date.now();
  if (diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, mins };
}

function getStatusClass(status) {
  const normalized = status.toLowerCase();
  if (normalized === "almost full") return "status-almost-full";
  if (normalized === "fully booked") return "status-fully-booked";
  return "status-open";
}

/* Render Upcoming Event (filters out expired events automatically) */
function renderUpcomingEvent() {
  const container = document.getElementById("upcoming-event-container");
  if (!container) return;

  const now = Date.now();
  const upcoming = EVENTS.filter((ev) => new Date(ev.dateISO).getTime() > now);
  const completedCount = EVENTS.length - upcoming.length;

  if (upcoming.length === 0) {
    container.innerHTML = `
      <div class="upcoming-empty">
        <p class="eyebrow">Stay Tuned</p>
        <h3 class="upcoming-title">Next gathering is being planned</h3>
        <p class="upcoming-desc">
          ${completedCount > 0 ? "Our recent event has been completed. " : ""}New camps and coffee meets are announced first on WhatsApp and Instagram.
        </p>
        <div class="upcoming-empty-actions">
          <a
            href="https://api.whatsapp.com/send?phone=96871284722&text=Hi%20Poyivaraam%2C%20please%20notify%20me%20about%20the%20next%20upcoming%20event!"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Get Notified on WhatsApp
          </a>
          <a
            href="https://www.instagram.com/poyivaraam.com_/"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-secondary"
          >
            Follow @poyivaraam.com_
          </a>
        </div>
      </div>
    `;
    return;
  }

  const ev = upcoming[0];
  const countdown = getCountdownParts(ev.dateISO);
  const isBookedOut = ev.status.toLowerCase() === "fully booked";
  const ctaText = isBookedOut ? "Join Waitlist on WhatsApp" : "Book on WhatsApp";

  container.innerHTML = `
    <article class="upcoming-card">
      <div class="upcoming-posters">
        <img
          src="${ev.poster}"
          alt="${ev.posterAlt}"
          width="${ev.posterWidth}"
          height="${ev.posterHeight}"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="upcoming-body">
        <div class="upcoming-top-row">
          <div class="upcoming-meta">
            <span>${ev.date}</span>
            <span>·</span>
            <span>${ev.location}</span>
          </div>
          <span class="event-status-badge ${getStatusClass(ev.status)}">${ev.status}</span>
        </div>
        <h3 class="upcoming-title">${ev.title}</h3>
        <p class="upcoming-desc">${ev.description}</p>
        ${
          countdown
            ? `
          <div class="event-countdown" id="event-countdown" aria-live="polite">
            <span class="countdown-label">Starts in</span>
            <div class="countdown-units">
              <span class="countdown-unit"><strong data-cd="days">${countdown.days}</strong>d</span>
              <span class="countdown-unit"><strong data-cd="hours">${countdown.hours}</strong>h</span>
              <span class="countdown-unit"><strong data-cd="mins">${countdown.mins}</strong>m</span>
            </div>
          </div>
        `
            : ""
        }
        <div class="upcoming-inclusions">
          ${ev.inclusions.map((item) => `<span class="inclusion-chip">${item}</span>`).join("")}
        </div>
        <div class="upcoming-footer">
          <div class="upcoming-price">
            <span class="price-value">${ev.price}</span>
            <span class="price-note">per person</span>
          </div>
          <a
            href="${ev.whatsappUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            ${ctaText}
          </a>
        </div>
      </div>
    </article>
  `;

  if (countdown) {
    setInterval(() => {
      const next = getCountdownParts(ev.dateISO);
      if (!next) {
        renderUpcomingEvent();
        return;
      }
      const cdEl = document.getElementById("event-countdown");
      if (!cdEl) return;
      cdEl.querySelector('[data-cd="days"]').textContent = next.days;
      cdEl.querySelector('[data-cd="hours"]').textContent = next.hours;
      cdEl.querySelector('[data-cd="mins"]').textContent = next.mins;
    }, 60000);
  }
}

/* Render Custom Instagram Cards */
function renderInstagramPosts() {
  const grid = document.getElementById("instagram-grid");
  if (!grid) return;

  const igIconSvg = `
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  `;

  grid.innerHTML =
    INSTAGRAM_POSTS.map(
      (post) => `
      <a
        href="${post.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="ig-photo-card"
        aria-label="View on Instagram: ${post.title}"
      >
        <div class="ig-photo-frame">
          <img
            src="${post.thumb}"
            alt="${post.alt}"
            width="${post.width}"
            height="${post.height}"
            loading="lazy"
            decoding="async"
          />
          <span class="ig-hover-badge" aria-hidden="true">
            ${igIconSvg}
            <span>View on Instagram</span>
          </span>
        </div>
        <div class="ig-photo-caption">
          <span class="ig-photo-meta">${post.meta}</span>
          <h3 class="ig-photo-title">${post.title}</h3>
        </div>
      </a>
    `
    ).join("") +
    `
      <a
        href="https://www.instagram.com/poyivaraam.com_/"
        target="_blank"
        rel="noopener noreferrer"
        class="ig-more-card"
      >
        <img src="assets/logo.webp" alt="Poyivaraam logo" class="ig-more-avatar" width="64" height="64" loading="lazy" decoding="async" />
        <span class="ig-more-handle">@poyivaraam.com_</span>
        <h3 class="ig-more-title">Explore all 182+ posts &amp; reels</h3>
        <p class="ig-more-desc">
          See highlights from 14th Camp, She Camp, Onam, Salalah trips, and upcoming announcements.
        </p>
        <span class="btn btn-primary btn-sm">Open Instagram &rarr;</span>
      </a>
    `;
}

/* Mobile Menu */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");

if (mobileMenuBtn && mobileNav) {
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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileNav.hidden) {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.focus();
    }
  });
}

/* Scroll-to-Top Button */
const scrollTopBtn = document.getElementById("scroll-top-btn");
if (scrollTopBtn) {
  window.addEventListener(
    "scroll",
    () => {
      scrollTopBtn.hidden = window.scrollY < 400;
    },
    { passive: true }
  );

  scrollTopBtn.addEventListener("click", () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });
}

/* Subtle Section Entrance Animations */
function initRevealAnimations() {
  const sections = document.querySelectorAll(".reveal-section");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    sections.forEach((sec) => sec.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* Init */
renderUpcomingEvent();
renderInstagramPosts();
initRevealAnimations();
