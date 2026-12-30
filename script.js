/* ==========================================================================
   Poyivaraam — Events, Custom Instagram Cards & UX Script
   ========================================================================== */

/* Events live in events.json (edited through Pages CMS, see README).
   All times are Oman time (UTC+4). */
const WHATSAPP_NUMBER = "96871284722";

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
function escapeHtml(value) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (ch) => map[ch]);
}

/* "2026-12-31T18:00" is read as Oman time, wherever the visitor is */
function toTime(value) {
  return new Date(`${String(value ?? "").slice(0, 16)}:00+04:00`).getTime();
}

function formatDate(time) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Muscat"
  }).format(time);
}

function getCountdownParts(startTime) {
  const diff = startTime - Date.now();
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

/* Poster images. Two or more become a swipeable carousel. */
function renderGallery(ev) {
  const images = (ev.images || []).filter(Boolean);
  if (images.length === 0) return "";

  const slides = images
    .map((src, i) => {
      const label = images.length > 1 ? `${ev.title} image ${i + 1} of ${images.length}` : `${ev.title} poster`;
      return `<button type="button" class="gallery-slide" aria-label="${escapeHtml(`View ${label} full size`)}"><img src="${escapeHtml(encodeURI(String(src).replace(/^\//, "")))}" alt="${escapeHtml(label)}" loading="lazy" decoding="async" /></button>`;
    })
    .join("");

  if (images.length === 1) return `<div class="gallery"><div class="gallery-track">${slides}</div></div>`;

  return `
    <div class="gallery">
      <div class="gallery-track">${slides}</div>
      <button type="button" class="gallery-btn gallery-prev" aria-label="Previous image" disabled>&#8249;</button>
      <button type="button" class="gallery-btn gallery-next" aria-label="Next image">&#8250;</button>
      <div class="gallery-dots" aria-hidden="true">
        ${images.map((_, i) => `<span class="gallery-dot${i === 0 ? " is-active" : ""}"></span>`).join("")}
      </div>
    </div>
  `;
}

function initGalleries(root) {
  root.querySelectorAll(".gallery").forEach((gallery) => {
    const track = gallery.querySelector(".gallery-track");
    const prev = gallery.querySelector(".gallery-prev");
    const next = gallery.querySelector(".gallery-next");
    if (!prev || !next) return;
    const dots = gallery.querySelectorAll(".gallery-dot");

    const move = (step) => track.scrollBy({ left: step * track.clientWidth });
    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));

    track.addEventListener(
      "scroll",
      () => {
        const index = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
        prev.disabled = index === 0;
        next.disabled = index === dots.length - 1;
      },
      { passive: true }
    );
  });
}

/* Tap a poster to read it full size */
function initLightbox() {
  const dialog = document.getElementById("lightbox");
  if (!dialog || !dialog.showModal) return;
  const image = dialog.querySelector("img");

  document.addEventListener("click", (e) => {
    const slide = e.target.closest(".gallery-slide");
    if (!slide) return;
    const source = slide.querySelector("img");
    image.src = source.src;
    image.alt = source.alt;
    dialog.showModal();
  });

  // Any click closes: the close button, the image or the dark surround
  dialog.addEventListener("click", () => dialog.close());
}

/* Ended events move here by themselves, newest first */
const PAST_PAGE_SIZE = 8;
let pastVisible = PAST_PAGE_SIZE;

function renderPastEvents(events) {
  const section = document.getElementById("past-events");
  const grid = document.getElementById("past-events-grid");
  const moreBtn = document.getElementById("past-events-more");
  if (!section || !grid || !moreBtn) return;

  const now = Date.now();
  const past = events
    .filter((ev) => toTime(ev.end) <= now)
    .sort((a, b) => toTime(b.start) - toTime(a.start));

  section.hidden = past.length === 0;
  document.querySelectorAll('a[href="#past-events"]').forEach((link) => {
    link.hidden = past.length === 0;
  });

  grid.innerHTML = past
    .slice(0, pastVisible)
    .map(
      (ev) => `
      <article class="past-card">
        ${renderGallery(ev)}
        <div class="past-body">
          <p class="past-meta">${formatDate(toTime(ev.start))} · ${escapeHtml(ev.location)}</p>
          <h3 class="past-title">${escapeHtml(ev.title)}</h3>
          <p class="past-desc">${escapeHtml(ev.description)}</p>
        </div>
      </article>
    `
    )
    .join("");
  initGalleries(grid);

  moreBtn.hidden = past.length <= pastVisible;
  moreBtn.onclick = () => {
    pastVisible += PAST_PAGE_SIZE;
    renderPastEvents(events);
  };
}

function getBookingUrl(ev) {
  const message = `Hi Poyivaraam, I would like to book ${ev.title} at ${ev.location}!`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

function getCtaText(ev) {
  return String(ev.status).toLowerCase() === "fully booked" ? "Join Waitlist on WhatsApp" : "Book on WhatsApp";
}

/* Smaller cards for the events after the next one */
function renderLaterEvents(later) {
  if (later.length === 0) return "";

  const cards = later
    .map((ev) => {
      const status = ev.status || "Open";
      return `
      <article class="past-card later-card">
        ${renderGallery(ev)}
        <div class="past-body later-body">
          <span class="event-status-badge ${getStatusClass(status)}">${escapeHtml(status)}</span>
          <p class="past-meta">${formatDate(ev.startTime)} · ${escapeHtml(ev.location)}</p>
          <h3 class="past-title">${escapeHtml(ev.title)}</h3>
          <p class="past-desc">${escapeHtml(ev.description)}</p>
          <div class="later-footer">
            ${ev.price ? `<p class="later-price">${escapeHtml(ev.price)} <span>per person</span></p>` : ""}
            <a href="${getBookingUrl(ev)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${getCtaText(ev)}</a>
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  return `
    <h3 class="later-heading">More coming up</h3>
    <div class="past-grid later-grid">${cards}</div>
  `;
}

/* The next event gets the large card, any others are listed below it.
   Each stays visible until its end time. */
let countdownTimer;

function renderUpcomingEvent(events) {
  const container = document.getElementById("upcoming-event-container");
  if (!container) return;
  clearInterval(countdownTimer);

  const now = Date.now();
  const timed = events.map((ev) => ({ ...ev, startTime: toTime(ev.start), endTime: toTime(ev.end) }));
  const upcoming = timed.filter((ev) => ev.endTime > now).sort((a, b) => a.startTime - b.startTime);

  const heading = document.getElementById("upcoming-heading");
  if (heading) heading.textContent = upcoming.length > 1 ? "Join our next gatherings" : "Join our next gathering";

  if (upcoming.length === 0) {
    container.innerHTML = `
      <div class="upcoming-empty">
        <p class="eyebrow">Stay Tuned</p>
        <h3 class="upcoming-title">Next gathering is being planned</h3>
        <p class="upcoming-desc">
          New camps and coffee meets are announced first on WhatsApp and Instagram.
        </p>
        <div class="upcoming-empty-actions">
          <a
            href="https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent("Hi Poyivaraam, please notify me about the next upcoming event!")}"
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
  const countdown = getCountdownParts(ev.startTime);
  const status = ev.status || "Open";
  const gallery = renderGallery(ev);

  container.innerHTML = `
    <article class="upcoming-card">
      ${gallery ? `<div class="upcoming-posters">${gallery}</div>` : ""}
      <div class="upcoming-body">
        <div class="upcoming-top-row">
          <div class="upcoming-meta">
            <span>${formatDate(ev.startTime)}</span>
            <span>·</span>
            <span>${escapeHtml(ev.location)}</span>
          </div>
          <span class="event-status-badge ${getStatusClass(status)}">${escapeHtml(status)}</span>
        </div>
        <h3 class="upcoming-title">${escapeHtml(ev.title)}</h3>
        <p class="upcoming-desc">${escapeHtml(ev.description)}</p>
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
            : `
          <div class="event-countdown">
            <span class="countdown-label">Happening now</span>
          </div>
        `
        }
        <div class="upcoming-inclusions">
          ${(ev.inclusions || []).map((item) => `<span class="inclusion-chip">${escapeHtml(item)}</span>`).join("")}
        </div>
        <div class="upcoming-footer">
          <div class="upcoming-price">
            ${
              ev.price
                ? `<span class="price-value">${escapeHtml(ev.price)}</span>
            <span class="price-note">per person</span>`
                : ""
            }
          </div>
          <a
            href="${getBookingUrl(ev)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            ${getCtaText(ev)}
          </a>
        </div>
      </div>
    </article>
    ${renderLaterEvents(upcoming.slice(1))}
  `;

  initGalleries(container);

  countdownTimer = setInterval(() => {
    const next = getCountdownParts(ev.startTime);
    // Redraw when the next event starts, and when any listed event ends
    if (upcoming.some((item) => Date.now() >= item.endTime) || (countdown && !next)) {
      renderUpcomingEvent(events);
      renderPastEvents(events);
      return;
    }
    const cdEl = document.getElementById("event-countdown");
    if (!next || !cdEl) return;
    cdEl.querySelector('[data-cd="days"]').textContent = next.days;
    cdEl.querySelector('[data-cd="hours"]').textContent = next.hours;
    cdEl.querySelector('[data-cd="mins"]').textContent = next.mins;
  }, 60000);
}

async function loadEvents() {
  try {
    const response = await fetch("events.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const events = data.events || [];
    renderUpcomingEvent(events);
    renderPastEvents(events);
    // The section starts hidden, so a direct link has to scroll once it is filled
    if (window.location.hash === "#past-events") {
      document.getElementById("past-events").scrollIntoView();
    }
  } catch (error) {
    console.error("Could not load events.json", error);
    renderUpcomingEvent([]);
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
        <h3 class="ig-more-title">Explore all <span data-stat="posts">182+</span> posts &amp; reels</h3>
        <p class="ig-more-desc">
          See highlights from 14th Camp, She Camp, Onam, Salalah trips, and upcoming announcements.
        </p>
        <span class="btn btn-primary btn-sm">Open Instagram &rarr;</span>
      </a>
    `;
}

/* Instagram counts come from stats.json. The numbers in the HTML are the fallback. */
async function loadStats() {
  try {
    const response = await fetch("stats.json", { cache: "no-cache" });
    if (!response.ok) return;
    const stats = await response.json();
    document.querySelectorAll("[data-stat]").forEach((el) => {
      const value = stats[el.dataset.stat];
      if (value) el.textContent = value;
    });
  } catch (error) {
    console.error("Could not load stats.json", error);
  }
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
const yearEl = document.getElementById("current-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

loadEvents();
initLightbox();
renderInstagramPosts();
loadStats();
initRevealAnimations();
