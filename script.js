/* ==========================================================================
   Poyivaraam Oman — Upcoming Events, Coffee Meets, Past Programs & Booking
   ========================================================================== */

const UPCOMING_EVENTS = [
  {
    id: "new-year-night-2027",
    title: "Poyivaraam – New Year Night 2027",
    category: "beach",
    categoryLabel: "Beach & Overnight",
    date: "Dec 31, 2026",
    duration: "Overnight",
    frequency: "Barka Sawadi",
    price: "10 OMR",
    seatsLeft: 8,
    lowSeats: true,
    image: "assets/past-qantab-beach.jpg",
    imageAlt: "Poyivaraam beach camp with glowing tents and campfire by the sea in Oman",
    description:
      "Welcome 2027 with strangers who become friends—music night, delicious dinner, fun games, pool activities, surprise gifts & campfire.",
    highlights: ["Music & Dinner", "Pool & Games", "Campfire"]
  },
  {
    id: "muscat-coffee-meet",
    title: "Muscat Strangers Coffee Meet",
    category: "coffee",
    categoryLabel: "Coffee & City Meets",
    date: "Jan 03, 2027",
    duration: "2.5 Hours",
    frequency: "Shatti Al Qurum",
    price: "3 OMR",
    seatsLeft: 6,
    lowSeats: true,
    image: "assets/hero-group-trip.jpg",
    imageAlt: "Small group of young adults laughing and connecting over conversations",
    description:
      "A relaxed evening coffee meet-up in Muscat for 6–10 solo attendees. Guided icebreakers, stories, and easy conversations over specialty coffee.",
    highlights: ["6–10 people", "Solo-friendly", "Weekly in Muscat"]
  },
  {
    id: "bidiya-desert-camp",
    title: "Desert Strangers Camp — Bidiya",
    category: "desert",
    categoryLabel: "Desert & Mountains",
    date: "Jan 15, 2027",
    duration: "1N / 2D",
    frequency: "Wahiba Sands",
    price: "30 OMR",
    seatsLeft: 10,
    lowSeats: false,
    image: "assets/past-bidiya-campfire.jpg",
    imageAlt: "Desert Strangers Camp in Bidiya with tents, campfire, and guitar music under sunset",
    description:
      "Head away from the hustle into the Omani desert. Includes transportation, camping tents, breakfast, dinner, tea & snacks, music, and games.",
    highlights: ["Transport included", "Tents & Meals", "Bonfire & Music"]
  },
  {
    id: "qantab-bioluminescence-camp",
    title: "Qantab Private Beach Camp",
    category: "beach",
    categoryLabel: "Beach & Overnight",
    date: "Jan 22, 2027",
    duration: "1N / 2D",
    frequency: "Qantab, Muscat",
    price: "18 OMR",
    seatsLeft: 9,
    lowSeats: false,
    image: "assets/trip-varkala-beach.jpg",
    imageAlt: "Coastal sunset gathering by the sea with small group of travelers",
    description:
      "Witness shimmering bioluminescent waves at Qantab Private Beach. Includes stay, transportation, breakfast & dinner, music, and beach games.",
    highlights: ["Private Beach", "Stay & Meals", "Music & Games"]
  },
  {
    id: "jebel-akhdar-she-camp",
    title: "Jebel Akhdar She Camp (Women-Only)",
    category: "women",
    categoryLabel: "Women-Only",
    date: "Jan 29, 2027",
    duration: "1N / 2D",
    frequency: "Jebel Akhdar",
    price: "25 OMR",
    seatsLeft: 7,
    lowSeats: true,
    image: "assets/past-jebel-akhdar.jpg",
    imageAlt: "Women travelers camping together on Jebel Akhdar mountain ridge in Oman",
    description:
      "A safe, empowering mountain escape curated for women. Includes breakfast, lunch, dinner, tea & snacks, transport, tent stay, music, and games.",
    highlights: ["Women-only", "All meals", "Mountain camp"]
  },
  {
    id: "ghubra-lake-park-meetup",
    title: "Strangers One-Day Meet-Up",
    category: "coffee",
    categoryLabel: "Coffee & City Meets",
    date: "Feb 05, 2027",
    duration: "Half Day",
    frequency: "Ghubra Lake Park",
    price: "3 OMR",
    seatsLeft: 12,
    lowSeats: false,
    image: "assets/gallery-bonfire.jpg",
    imageAlt: "Friends gathered together sharing stories, tea, and acoustic music",
    description:
      "Our signature Muscat park hangout! Connect with new people in the city through group games, shared stories, music, and sunset refreshments.",
    highlights: ["Ghubra Lake Park", "Games & Music", "3 OMR pass"]
  }
];

const PAST_PHOTOS = [
  {
    id: "past-1",
    title: "Qantab Private Beach — National Day Camp",
    location: "Qantab, Muscat · Nov 27, 2026",
    group: "Bioluminescent beach camp · Stay, Music & Games",
    category: "beaches",
    layout: "featured",
    src: "assets/past-qantab-beach.jpg",
    alt: "Poyivaraam Qantab Private Beach Camp poster and night beach campfire photo"
  },
  {
    id: "past-2",
    title: "Jebel Akhdar She Camp",
    location: "Jebel Akhdar, Oman · Oct 23, 2026",
    group: "Women-only mountain camp · Poyivaraam × Flamingos",
    category: "desert",
    layout: "tall",
    src: "assets/past-jebel-akhdar.jpg",
    alt: "Jebel Akhdar She Camp women travelers seated on mountain ridge beside tent"
  },
  {
    id: "past-3",
    title: "Desert Strangers Camp — Bidiya",
    location: "Bidiya, Oman · Nov 13, 2026",
    group: "30 OMR · Tents, Dinner, Transport & Bonfire",
    category: "desert",
    layout: "standard",
    src: "assets/past-bidiya-desert.jpg",
    alt: "Desert Strangers Camp in Bidiya Oman with desert tent and sunset campfire"
  },
  {
    id: "past-4",
    title: "Bidiya Bonfire & Acoustic Night",
    location: "Bidiya Sands · Nov 13, 2026",
    group: "Music, stories & tea under desert skies",
    category: "meets",
    layout: "standard",
    src: "assets/past-bidiya-campfire.jpg",
    alt: "Strangers gathered around a desert campfire playing guitar in Bidiya"
  },
  {
    id: "past-5",
    title: "Muscat Coffee & Sunset Chai Meets",
    location: "Muscat · Weekly Gatherings",
    group: "6–10 strangers · Icebreakers & real talk",
    category: "meets",
    layout: "standard",
    src: "assets/hero-group-trip.jpg",
    alt: "Young adults laughing together during a weekend gathering"
  },
  {
    id: "past-6",
    title: "Ghubra Lake Park One-Day Meet-Up",
    location: "Ghubra Lake Park, Muscat · Dec 25, 2026",
    group: "3 OMR · Stories, Games & Music",
    category: "meets",
    layout: "featured",
    src: "assets/trip-coorg-camp.jpg",
    alt: "Small group of friends gathered around warm string lights and campfire"
  }
];

const VIBE_QUESTIONS = [
  {
    question: "What kind of experience are you in the mood for?",
    options: [
      { label: "A quick 2–3 hour coffee or park meet in Muscat", tag: "coffee" },
      { label: "An overnight beach party or coastal camp", tag: "beach" },
      { label: "Desert dunes in Bidiya or mountain air in Jebel Akhdar", tag: "desert" }
    ]
  },
  {
    question: "What's your ideal budget & format?",
    options: [
      { label: "Light & easy (3–10 OMR)", tag: "light" },
      { label: "All-inclusive overnight camp (18–30 OMR)", tag: "camp" }
    ]
  },
  {
    question: "Who would you like to travel or meet with?",
    options: [
      { label: "Mixed group (solo travelers, friends & families — all ages)", tag: "mixed" },
      { label: "Women-only mountain camp edition", tag: "women" }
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
      : UPCOMING_EVENTS.filter((ev) => ev.category === filter);

  eventsGrid.innerHTML = filtered
    .map(
      (ev) => `
      <article class="event-card" data-category="${ev.category}">
        <div class="event-card-media">
          <img src="${ev.image}" alt="${ev.imageAlt}" loading="lazy" />
          <div class="event-badges">
            <span class="event-category-tag">${ev.categoryLabel}</span>
            <span class="event-seats-tag ${ev.lowSeats ? "low" : ""}">${ev.seatsLeft} slots left</span>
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

/* Render Past Programs & Photos */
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
        aria-label="View program: ${photo.title}"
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
  options.push(`<option value="custom-group">Corporate / Custom Group Trip in Oman</option>`);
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
    bookingTripSummary.textContent = `${selected.date} · ${selected.frequency} · ${selected.price} · ${selected.seatsLeft} slots left`;
  } else {
    bookingTripSummary.textContent = "Custom group itinerary for teams, friends & communities in Oman.";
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
    const experience = vibeAnswers[0];
    const budget = vibeAnswers[1];
    const groupPref = vibeAnswers[2];
    let matchedId = "muscat-coffee-meet";

    if (groupPref === "women") matchedId = "jebel-akhdar-she-camp";
    else if (experience === "beach" && budget === "light") matchedId = "new-year-night-2027";
    else if (experience === "beach") matchedId = "qantab-bioluminescence-camp";
    else if (experience === "desert") matchedId = "bidiya-desert-camp";
    else if (experience === "coffee") matchedId = "muscat-coffee-meet";

    const trip = UPCOMING_EVENTS.find((ev) => ev.id === matchedId) || UPCOMING_EVENTS[0];

    progressEl.textContent = "Your Oman Match";
    questionEl.hidden = true;
    optionsEl.hidden = true;
    resultEl.hidden = false;
    resultEl.innerHTML = `
      <div class="matcher-result-card">
        <h4>${trip.title}</h4>
        <p>${trip.description}</p>
        <p><strong>${trip.date}</strong> · ${trip.frequency} · ${trip.price} (${trip.seatsLeft} slots left)</p>
        <div class="matcher-result-actions">
          <button type="button" class="btn btn-primary btn-sm" data-open-booking="${trip.id}">Book This Spot</button>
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
  bookingConfirmationText.textContent = `Thanks, ${name}! We've reserved a provisional slot for ${tripLabel}. Team Poyivaraam will reach out on WhatsApp (+968 7128 4722) shortly.`;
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
  newsletterFeedback.textContent = `You're on the list (${val}). We'll ping you before the next Oman meet or camp drops!`;
  newsletterForm.reset();
});

/* Initial Render */
populateBookingSelect();
renderEvents("all");
renderGallery("all");
renderVibeStep();
