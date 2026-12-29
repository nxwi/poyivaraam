/* ==========================================================================
   Poyivaraam — Interactive Events, Past Photos Lightbox, Vibe Matcher & Booking
   ========================================================================== */

const UPCOMING_EVENTS = [
  {
    id: "manali-sissu-kasol",
    title: "Manali – Sissu – Kasol – Manikaran",
    category: "snow",
    categoryLabel: "Snow Trips",
    date: "Jan 07, 2027",
    duration: "4N / 5D",
    frequency: "Runs bi-weekly",
    price: "₹5,999",
    seatsLeft: 16,
    lowSeats: false,
    image: "assets/trip-manali-snow.jpg",
    imageAlt: "Group of solo travelers trekking along a snow-covered ridge in Manali",
    description:
      "Snowy trails through Atal Tunnel to Sissu, riverside cafés in Kasol, and bonfire nights with 12–15 fellow solo travelers.",
    highlights: ["Ages 18–38", "8–15 group", "Boutique hostel"]
  },
  {
    id: "varkala-cliff-escape",
    title: "Varkala Cliff & Backwater Escape",
    category: "beach",
    categoryLabel: "Beach & Cliffs",
    date: "Jan 17, 2027",
    duration: "2N / 3D",
    frequency: "Every weekend",
    price: "₹4,499",
    seatsLeft: 5,
    lowSeats: true,
    image: "assets/trip-varkala-beach.jpg",
    imageAlt: "Travelers watching sunset from Varkala red cliffs overlooking the Arabian Sea",
    description:
      "Sunrise kayaking in Munroe backwaters, cliffside sunset circles, surf lessons, and late-night acoustic sessions by the sea.",
    highlights: ["Ages 18–38", "Solo-friendly", "Sunset circle"]
  },
  {
    id: "wayanad-coorg-camp",
    title: "Wayanad & Coorg Misty Forest Camp",
    category: "camp",
    categoryLabel: "Hostels & Camps",
    date: "Jan 24, 2027",
    duration: "2N / 3D",
    frequency: "Runs bi-weekly",
    price: "₹4,899",
    seatsLeft: 7,
    lowSeats: true,
    image: "assets/trip-coorg-camp.jpg",
    imageAlt: "Glamping tents glowing with warm string lights around a campfire in Coorg",
    description:
      "Coffee-estate glamping under misty canopies, waterfall hikes, estate walks, and unscripted bonfire conversations.",
    highlights: ["Glamping tents", "Bonfire & chai", "10–14 group"]
  },
  {
    id: "munnar-tea-trail",
    title: "Munnar Tea Trail & Kolukkumalai Sunrise",
    category: "weekend",
    categoryLabel: "Weekend Trips",
    date: "Feb 06, 2027",
    duration: "2N / 3D",
    frequency: "Weekend getaway",
    price: "₹3,999",
    seatsLeft: 9,
    lowSeats: false,
    image: "assets/gallery-roadtrip.jpg",
    imageAlt: "Young travelers smiling along winding mountain roads in Munnar tea plantations",
    description:
      "4x4 sunrise drive above the clouds at Kolukkumalai, misty tea-garden walks, and cozy hostel dinners with new friends.",
    highlights: ["Jeep sunrise", "Road trip", "Weekend"]
  },
  {
    id: "tosh-stargazing-escape",
    title: "Tosh & Parvati Mid-Week Stargazing",
    category: "weekday",
    categoryLabel: "Weekday Escapes",
    date: "Feb 12, 2027",
    duration: "4N / 5D",
    frequency: "Mid-week break",
    price: "₹7,499",
    seatsLeft: 4,
    lowSeats: true,
    image: "assets/gallery-bonfire.jpg",
    imageAlt: "Small group of travelers gathered around a mountain bonfire under the Milky Way",
    description:
      "Skip the weekend crowds. Work-friendly mountain stays, pine-forest hikes, guitar bonfires, and clear Himalayan night skies.",
    highlights: ["Remote-work friendly", "Stargazing", "Small batch"]
  },
  {
    id: "kodaikanal-pine-retreat",
    title: "Kodaikanal Pine Forest & Hostel Retreat",
    category: "weekend",
    categoryLabel: "Weekend Trips",
    date: "Feb 21, 2027",
    duration: "2N / 3D",
    frequency: "Monthly edition",
    price: "₹4,299",
    seatsLeft: 11,
    lowSeats: false,
    image: "assets/hero-group-trip.jpg",
    imageAlt: "Group of young travelers laughing at a misty Western Ghats viewpoint",
    description:
      "Misty ridge hikes, homemade chocolate tasting, quiet lake mornings, and community-cooked dinners in the hills.",
    highlights: ["Ages 18–38", "Pine trails", "Community stay"]
  }
];

const PAST_PHOTOS = [
  {
    id: "photo-1",
    title: "Golden hour above the Western Ghats",
    location: "Munnar Ridge · Nov 2026",
    group: "12 strangers · 100% solo signups",
    category: "mountains",
    layout: "featured",
    src: "assets/hero-group-trip.jpg",
    alt: "Four young travelers laughing together at a misty mountain viewpoint at golden hour"
  },
  {
    id: "photo-2",
    title: "Winding roads & tea-estate stops",
    location: "Munnar – Gap Road · Oct 2026",
    group: "14 travelers · Weekend batch",
    category: "mountains",
    layout: "tall",
    src: "assets/gallery-roadtrip.jpg",
    alt: "Young travelers smiling together beside a winding tea-plantation road"
  },
  {
    id: "photo-3",
    title: "Cliffside sunset circle",
    location: "Varkala North Cliff · Dec 2026",
    group: "11 travelers · Beach edition",
    category: "beaches",
    layout: "standard",
    src: "assets/trip-varkala-beach.jpg",
    alt: "Group of solo travelers sitting on the Varkala cliff watching the sunset over the sea"
  },
  {
    id: "photo-4",
    title: "First snow walk to Sissu",
    location: "Manali – Sissu · Dec 2026",
    group: "15 travelers · Snow batch #08",
    category: "mountains",
    layout: "standard",
    src: "assets/trip-manali-snow.jpg",
    alt: "Six travelers hiking single-file along a snowy Himalayan ridge"
  },
  {
    id: "photo-5",
    title: "Chai, guitar & Milky Way skies",
    location: "Tosh Valley · Nov 2026",
    group: "9 travelers · Mid-week escape",
    category: "nights",
    layout: "standard",
    src: "assets/gallery-bonfire.jpg",
    alt: "Eight travelers sharing chai and guitar music around a bonfire under starry skies"
  },
  {
    id: "photo-6",
    title: "Blue hour at the coffee estate camp",
    location: "Coorg – Wayanad · Oct 2026",
    group: "13 travelers · Camp edition",
    category: "nights",
    layout: "featured",
    src: "assets/trip-coorg-camp.jpg",
    alt: "Warmly lit glamping tents and friends around a campfire in a misty forest"
  }
];

const VIBE_QUESTIONS = [
  {
    question: "What scenery recharges you most?",
    options: [
      { label: "Crisp snow & high mountain ridges", tag: "snow" },
      { label: "Ocean cliffs & sunset waves", tag: "beach" },
      { label: "Misty coffee forests & tea trails", tag: "camp" }
    ]
  },
  {
    question: "How long do you want to escape?",
    options: [
      { label: "Quick 2N/3D weekend reset", tag: "weekend" },
      { label: "4–5 days to really unplug", tag: "extended" }
    ]
  },
  {
    question: "Pick your ideal evening with strangers:",
    options: [
      { label: "Acoustic guitar around a forest bonfire", tag: "bonfire" },
      { label: "Cliffside cafés & ocean breeze", tag: "coast" }
    ]
  }
];

/* DOM Elements */
const eventsGrid = document.getElementById("events-grid");
const eventsFilterBar = document.getElementById("events-filter-bar");
const galleryGrid = document.getElementById("gallery-grid");
const galleryFilterBar = document.getElementById("gallery-filter-bar");

const bookingModal = document.getElementById("booking-modal");
const bookingModalClose = document.getElementById("booking-modal-close");
const bookingTripSelect = document.getElementById("booking-trip-select");
const bookingTripSummary = document.getElementById("booking-trip-summary");
const bookingForm = document.getElementById("booking-form");
const bookingConfirmation = document.getElementById("booking-confirmation");
const bookingConfirmationText = document.getElementById("booking-confirmation-text");
const bookingDoneBtn = document.getElementById("booking-done-btn");

const lightbox = document.getElementById("photo-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxMeta = document.getElementById("lightbox-meta");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterFeedback = document.getElementById("newsletter-feedback");

let activeLightboxIndex = 0;
let currentGalleryList = [...PAST_PHOTOS];
let vibeStep = 0;
let vibeAnswers = [];

/* Render Upcoming Events */
function renderEvents(filter = "all") {
  const filtered =
    filter === "all"
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter(
          (ev) => ev.category === filter || (filter === "weekend" && ev.category === "beach")
        );

  eventsGrid.innerHTML = filtered
    .map(
      (ev) => `
      <article class="event-card" data-category="${ev.category}">
        <div class="event-card-media">
          <img src="${ev.image}" alt="${ev.imageAlt}" loading="lazy" />
          <div class="event-badges">
            <span class="event-category-tag">${ev.categoryLabel}</span>
            <span class="event-seats-tag ${ev.lowSeats ? "low" : ""}">${ev.seatsLeft} seats left</span>
          </div>
        </div>
        <div class="event-card-body">
          <div class="event-meta-row">
            <span>${ev.date} · ${ev.duration}</span>
            <span class="event-frequency">${ev.frequency}</span>
          </div>
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-desc">${ev.description}</p>
          <div class="event-highlights">
            ${ev.highlights.map((h) => `<span class="highlight-chip">${h}</span>`).join("")}
          </div>
          <div class="event-card-footer">
            <div class="event-price">
              <span class="price-value">${ev.price}</span>
              <span class="price-note">per person</span>
            </div>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-open-booking="${ev.id}"
            >
              Book Spot
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

/* Render Past Photos */
function renderGallery(filter = "all") {
  currentGalleryList =
    filter === "all" ? [...PAST_PHOTOS] : PAST_PHOTOS.filter((p) => p.category === filter);

  galleryGrid.innerHTML = currentGalleryList
    .map(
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
          <span class="gallery-caption-meta">${photo.location} · ${photo.group}</span>
        </figcaption>
      </figure>
    `
    )
    .join("");
}

/* Populate Booking Select */
function populateBookingSelect() {
  const options = UPCOMING_EVENTS.map(
    (ev) => `<option value="${ev.id}">${ev.title} (${ev.date} · ${ev.price})</option>`
  );
  options.push(`<option value="corporate-custom">Corporate / Custom Group Trip</option>`);
  bookingTripSelect.innerHTML = options.join("");
}

/* Open / Close Booking Modal */
function openBookingModal(tripId = "") {
  if (tripId) {
    bookingTripSelect.value = tripId;
  }
  updateBookingSummary();
  bookingForm.hidden = false;
  bookingConfirmation.hidden = true;
  bookingModal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("booking-name").focus();
}

function closeBookingModal() {
  bookingModal.hidden = true;
  document.body.style.overflow = "";
}

function updateBookingSummary() {
  const selected = UPCOMING_EVENTS.find((ev) => ev.id === bookingTripSelect.value);
  if (selected) {
    bookingTripSummary.textContent = `${selected.date} · ${selected.duration} · ${selected.price} · ${selected.seatsLeft} seats left`;
  } else {
    bookingTripSummary.textContent = "Custom group itinerary for teams, startups & friend circles.";
  }
}

/* Lightbox Controls */
function openLightbox(index) {
  activeLightboxIndex = index;
  updateLightboxContent();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function updateLightboxContent() {
  const item = currentGalleryList[activeLightboxIndex];
  if (!item) return;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxMeta.textContent = `${item.location} · ${item.group}`;
}

function stepLightbox(delta) {
  if (!currentGalleryList.length) return;
  activeLightboxIndex =
    (activeLightboxIndex + delta + currentGalleryList.length) % currentGalleryList.length;
  updateLightboxContent();
}

/* Vibe Matcher Quiz */
function renderVibeStep() {
  const progressEl = document.getElementById("matcher-progress");
  const questionEl = document.getElementById("matcher-question");
  const optionsEl = document.getElementById("matcher-options");
  const resultEl = document.getElementById("matcher-result");

  if (vibeStep < VIBE_QUESTIONS.length) {
    const current = VIBE_QUESTIONS[vibeStep];
    progressEl.hidden = false;
    questionEl.hidden = false;
    optionsEl.hidden = false;
    resultEl.hidden = true;

    progressEl.textContent = `Step ${vibeStep + 1} of ${VIBE_QUESTIONS.length}`;
    questionEl.textContent = current.question;
    optionsEl.innerHTML = current.options
      .map(
        (opt) => `
        <button type="button" class="matcher-option-btn" data-vibe-tag="${opt.tag}">
          <span>${opt.label}</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      `
      )
      .join("");
  } else {
    const scenery = vibeAnswers[0];
    const length = vibeAnswers[1];
    let matchedId = "wayanad-coorg-camp";

    if (scenery === "snow" && length === "extended") matchedId = "manali-sissu-kasol";
    else if (scenery === "snow") matchedId = "tosh-stargazing-escape";
    else if (scenery === "beach") matchedId = "varkala-cliff-escape";
    else if (length === "weekend") matchedId = "munnar-tea-trail";

    const trip = UPCOMING_EVENTS.find((ev) => ev.id === matchedId) || UPCOMING_EVENTS[0];

    progressEl.textContent = "Your Match";
    questionEl.hidden = true;
    optionsEl.hidden = true;
    resultEl.hidden = false;
    resultEl.innerHTML = `
      <div class="matcher-result-card">
        <h4>${trip.title}</h4>
        <p>${trip.description}</p>
        <p><strong>${trip.date}</strong> · ${trip.duration} · ${trip.price} (${trip.seatsLeft} seats left)</p>
        <div class="matcher-result-actions">
          <button type="button" class="btn btn-primary btn-sm" data-open-booking="${trip.id}">Book This Trip</button>
          <button type="button" class="btn btn-secondary btn-sm" id="matcher-reset-btn">Try Again</button>
        </div>
      </div>
    `;
  }
}

/* Event Listeners */
eventsFilterBar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  eventsFilterBar.querySelectorAll(".filter-pill").forEach((p) => {
    p.classList.remove("active");
    p.setAttribute("aria-selected", "false");
  });
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  renderEvents(btn.dataset.filter);
});

galleryFilterBar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-gallery-filter]");
  if (!btn) return;
  galleryFilterBar.querySelectorAll(".filter-pill").forEach((p) => {
    p.classList.remove("active");
    p.setAttribute("aria-selected", "false");
  });
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  renderGallery(btn.dataset.galleryFilter);
});

galleryGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-photo-index]");
  if (!card) return;
  openLightbox(Number(card.dataset.photoIndex));
});

galleryGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest("[data-photo-index]");
    if (!card) return;
    e.preventDefault();
    openLightbox(Number(card.dataset.photoIndex));
  }
});

document.addEventListener("click", (e) => {
  const bookTrigger = e.target.closest("[data-open-booking]");
  if (bookTrigger) {
    if (!mobileNav.hidden) {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
    openBookingModal(bookTrigger.dataset.openBooking);
    return;
  }

  const footerFilter = e.target.closest("[data-footer-filter]");
  if (footerFilter) {
    const cat = footerFilter.dataset.footerFilter;
    const targetTab = eventsFilterBar.querySelector(`[data-filter="${cat}"]`);
    if (targetTab) targetTab.click();
    return;
  }

  const vibeOpt = e.target.closest("[data-vibe-tag]");
  if (vibeOpt) {
    vibeAnswers.push(vibeOpt.dataset.vibeTag);
    vibeStep += 1;
    renderVibeStep();
    return;
  }

  if (e.target.id === "matcher-reset-btn") {
    vibeStep = 0;
    vibeAnswers = [];
    renderVibeStep();
  }
});

bookingTripSelect.addEventListener("change", updateBookingSummary);
bookingModalClose.addEventListener("click", closeBookingModal);
bookingDoneBtn.addEventListener("click", closeBookingModal);

bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }
  const name = document.getElementById("booking-name").value.trim();
  const tripLabel = bookingTripSelect.options[bookingTripSelect.selectedIndex].text;
  bookingConfirmationText.textContent = `Thanks, ${name}! We've reserved a provisional spot for ${tripLabel}. Our trip captain will message you on WhatsApp within 2 hours.`;
  bookingForm.hidden = true;
  bookingConfirmation.hidden = false;
  bookingForm.reset();
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!bookingModal.hidden && e.key === "Escape") closeBookingModal();
  if (!lightbox.hidden) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  }
});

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

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = newsletterEmail.value.trim();
  if (!val || !newsletterEmail.checkValidity()) {
    newsletterFeedback.textContent = "Please enter a valid email address.";
    return;
  }
  newsletterFeedback.textContent = `You're on the list (${val}). We'll ping you before the next trip drops!`;
  newsletterForm.reset();
});

/* Initial Render */
populateBookingSelect();
renderEvents("all");
renderGallery("all");
renderVibeStep();
