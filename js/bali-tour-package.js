"use strict";

const BALI_WHATSAPP = "919811677746";

const baliPackages = {
  "bali-romantic": {
    title: "Romantic Escape to Bali | From Hills to Horizon",
    price: "INR 34,500",
    duration: "5 Nights / 6 Days",
    image: "/images/bali/bali-romantic.jpg",
    description: [
      "Romantic Escape to Bali | From Hills to Horizon",
      "Set out on a dreamy tropical escape to Bali, where golden beaches, lush hills, spiritual temples and luxury resorts create a perfect romantic retreat.",
      "This 5-night, 6-day package is specially curated for couples, honeymooners and travellers seeking a memorable Bali holiday from Delhi.",
    ],
    highlights: [
      "Return flights from Delhi",
      "Private airport transfers",
      "4-star or 5-star accommodation",
      "Daily breakfast",
      "Island tours and sightseeing",
      "Sunset cruise and candlelight dinner",
      "Visa assistance",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Bali - Transfer to Hotel",
        details: [
          "Meet and greet at Denpasar Airport",
          "Private transfer to hotel or resort",
          "Romantic room setup on arrival",
          "Leisure evening and overnight stay",
        ],
      },
      {
        day: "Day 2",
        title: "Ubud and Kintamani Highland Tour",
        details: [
          "Visit Tegenungan Waterfall and Tegalalang Rice Terrace",
          "Explore Ubud Art Village and Monkey Forest",
          "View Mount Batur and Lake Batur",
          "Visit a coffee plantation and overnight stay",
        ],
      },
      {
        day: "Day 3",
        title: "Bali Swing and Spa Session",
        details: [
          "Enjoy the Bali Swing experience",
          "Traditional Balinese couple spa treatment",
          "Evening for shopping or a beach walk",
          "Overnight stay in Seminyak or Kuta",
        ],
      },
      {
        day: "Day 4",
        title: "Nusa Penida Island Tour",
        details: [
          "Speedboat transfer to Nusa Penida",
          "Visit Kelingking Beach, Angel's Billabong and Broken Beach",
          "Lunch and return transfer",
          "Overnight stay in Bali",
        ],
      },
      {
        day: "Day 5",
        title: "Sunset Cruise and Candlelight Dinner",
        details: [
          "Leisure morning or optional water sports",
          "Romantic sunset dinner cruise",
          "Music and entertainment onboard",
          "Overnight stay in Bali",
        ],
      },
      {
        day: "Day 6",
        title: "Departure from Bali",
        details: [
          "Breakfast and hotel check-out",
          "Transfer to Denpasar Airport",
          "Departure for Delhi",
        ],
      },
    ],
    inclusions: [
      "Return flights from Delhi",
      "Private airport transfers",
      "4-star or 5-star accommodation",
      "Daily breakfast",
      "Sightseeing and tours",
      "Sunset cruise and candlelight dinner",
      "Visa assistance",
    ],
    exclusions: [
      "Personal expenses",
      "Meals not mentioned",
      "Travel insurance",
      "Optional tours and activities",
      "Bali visa fees unless confirmed",
      "Peak-season surcharges",
    ],
  },
  "bali-couple": {
    title: "Bali Couple Special Tour Package",
    price: "INR 27,999",
    duration: "4 Nights / 5 Days",
    image: "/images/bali/bali-couple.jpg",
    description: [
      "Bali Couple Special Tour Package",
      "Enjoy a romantic Bali escape with water sports, scenic Ubud and Kintamani tours, Uluwatu sunset views, a couple spa session and a candlelight dinner.",
      "The itinerary combines relaxation, culture, adventure and beautiful tropical surroundings.",
    ],
    highlights: [
      "Romantic couple experience",
      "Uluwatu and Tanah Lot sunsets",
      "Water sports at Tanjung Benoa",
      "Balinese couple spa",
      "Mount Batur and tropical nature",
      "Candlelight dinner",
      "Culture, adventure and romance",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Bali - Romantic Welcome",
        details: [
          "Arrival at Ngurah Rai International Airport",
          "Warm traditional welcome",
          "Private transfer to Kuta hotel",
          "Check-in and candlelight dinner",
          "Overnight stay in Kuta",
        ],
      },
      {
        day: "Day 2",
        title: "Ubud and Kintamani Tour",
        details: [
          "Breakfast at hotel",
          "Visit Ubud Art Village, Batubulan and Celuk",
          "Visit Tegenungan Waterfall",
          "Kintamani Volcano viewpoint and coffee plantation",
          "Overnight stay in Kuta",
        ],
      },
      {
        day: "Day 3",
        title: "Water Sports and Uluwatu Temple",
        details: [
          "Water sports at Tanjung Benoa",
          "Visit Padang Padang Beach",
          "Uluwatu Temple and Kecak Dance at sunset",
          "Optional Jimbaran seafood dinner",
          "Overnight stay in Kuta",
        ],
      },
      {
        day: "Day 4",
        title: "Tanah Lot and Spa",
        details: [
          "Leisurely breakfast",
          "One-hour Balinese couple spa",
          "Visit Tanah Lot Temple",
          "Explore local markets or beach walk",
          "Overnight stay in Kuta",
        ],
      },
      {
        day: "Day 5",
        title: "Departure",
        details: [
          "Breakfast at hotel",
          "Check-out and airport transfer",
          "End of the Bali escape",
        ],
      },
    ],
    inclusions: [
      "4 nights accommodation in a 3-star or 4-star hotel",
      "Daily breakfast",
      "One candlelight dinner",
      "Private AC sightseeing vehicle",
      "Water sports activities at Benoa Beach",
      "English-speaking driver or guide",
      "Airport and hotel transfers",
      "Entry fees to mentioned attractions",
      "One-hour couple spa",
      "Applicable taxes",
    ],
    exclusions: [
      "Airfare to and from Bali",
      "Visa on arrival",
      "Personal expenses",
      "Meals not mentioned",
      "Travel insurance",
      "Optional activities",
      "Festival-period surcharges",
    ],
  },
  "bali-tour": {
    title: "Bali Tour Package",
    price: "INR 24,999",
    duration: "4 Nights / 5 Days",
    image: "/images/bali/bali-tour.jpg",
    description: [
      "Bali Tour Package",
      "A 4-night, 5-day Bali holiday covering Ubud, Kintamani, Bedugul, Tanah Lot and Nusa Penida.",
      "This itinerary includes comfortable accommodation, scenic tours and the option to enjoy iconic water sports and island experiences.",
    ],
    highlights: [
      "Ubud and Kintamani sightseeing",
      "Tegalalang Rice Terrace",
      "Ulun Danu Beratan Temple",
      "Tanah Lot sunset",
      "Nusa Penida island tour",
      "Water sports options",
      "Comfortable 4-night stay",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Bali",
        details: [
          "Airport arrival and transfer",
          "Hotel check-in",
          "Evening at leisure",
          "Explore local markets or relax at the beach",
        ],
      },
      {
        day: "Day 2",
        title: "Ubud and Kintamani Tour",
        details: [
          "Visit Ubud Village",
          "Explore Tegalalang Rice Terrace",
          "Visit Kintamani Volcano viewpoint",
          "Views of Mount Batur and Lake Batur",
        ],
      },
      {
        day: "Day 3",
        title: "Bedugul and Tanah Lot",
        details: [
          "Visit Ulun Danu Beratan Temple",
          "Explore scenic Jatiluwih Rice Terraces",
          "Witness sunset at Tanah Lot Temple",
        ],
      },
      {
        day: "Day 4",
        title: "Nusa Penida Island Tour",
        details: [
          "Full-day Nusa Penida excursion",
          "Visit Angel's Billabong and Broken Beach",
          "Visit Kelingking Beach",
          "Snorkeling or leisure at Crystal Bay",
        ],
      },
      {
        day: "Day 5",
        title: "Departure",
        details: [
          "Breakfast at hotel",
          "Morning for shopping or relaxation",
          "Transfer to the airport",
        ],
      },
    ],
    inclusions: [
      "Hotel accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Sightseeing vehicle",
      "Selected guided tours",
      "Applicable taxes",
    ],
    exclusions: [
      "Airfare",
      "Visa fees",
      "Personal expenses",
      "Water sports unless confirmed",
      "Travel insurance",
      "Meals and activities not specified",
    ],
  },
};

/* ==========================================
   SHARED DETAIL PAGE LOGIC
========================================== */

/* ==========================================
   GET PACKAGE ID FROM URL
========================================== */

const params = new URLSearchParams(window.location.search);
const selectedPackageId = params.get("package");

const selectedPackage = baliPackages[selectedPackageId];

/* ==========================================
   ELEMENT HELPER
========================================== */

function createElement(tag, className, text = "") {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== "") {
    element.textContent = text;
  }

  return element;
}

/* ==========================================
   DESCRIPTION RENDER
========================================== */

function renderDescription(data) {
  const container = document.getElementById("packageDescription");
  container.replaceChildren();

  data.description.forEach((text) => {
    container.appendChild(createElement("p", "", text));
  });
}

/* ==========================================
   HIGHLIGHTS RENDER
========================================== */

function renderHighlights(data) {
  const container = document.getElementById("packageHighlights");
  container.replaceChildren();

  data.highlights.forEach((text) => {
    const item = createElement(
      "div",
      "flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3",
    );

    const icon = createElement(
      "i",
      "fa-solid fa-circle-check text-sky-600 mt-1 shrink-0",
    );

    const content = createElement(
      "span",
      "text-sm text-slate-600 leading-6",
      text,
    );

    item.append(icon, content);
    container.appendChild(item);
  });
}

/* ==========================================
   ITINERARY RENDER
========================================== */

function renderItinerary(data) {
  const container = document.getElementById("packageItinerary");
  const section = document.getElementById("itinerarySection");

  container.replaceChildren();

  if (!data.itinerary.length) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");

  data.itinerary.forEach((item) => {
    const card = createElement(
      "div",
      "rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5",
    );

    const heading = createElement(
      "div",
      "flex flex-wrap items-center gap-3 mb-4",
    );

    const day = createElement(
      "span",
      "bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg",
      item.day,
    );

    const title = createElement(
      "h3",
      "text-base font-bold text-slate-900",
      item.title,
    );

    heading.append(day, title);

    const list = createElement("ul", "space-y-3");

    item.details.forEach((detail) => {
      const li = createElement(
        "li",
        "flex items-start gap-2 text-sm text-slate-600 leading-6",
      );

      const icon = createElement(
        "i",
        "fa-solid fa-location-dot text-sky-600 mt-1 shrink-0",
      );

      const text = createElement("span", "", detail);

      li.append(icon, text);
      list.appendChild(li);
    });

    card.append(heading, list);
    container.appendChild(card);
  });
}

/* ==========================================
   INCLUSIONS / EXCLUSIONS RENDER
========================================== */

function renderList(containerId, items, type) {
  const container = document.getElementById(containerId);
  container.replaceChildren();

  if (!items.length) {
    const li = createElement(
      "li",
      "text-sm text-slate-500 leading-6",
      "Please contact our team for more details.",
    );

    container.appendChild(li);
    return;
  }

  items.forEach((text) => {
    const li = createElement("li", "flex items-start gap-2");

    const iconClass =
      type === "check"
        ? "fa-solid fa-circle-check text-emerald-600 mt-1 shrink-0"
        : "fa-solid fa-circle-xmark text-rose-500 mt-1 shrink-0";

    const icon = createElement("i", iconClass);
    const content = createElement("span", "text-sm leading-6", text);

    li.append(icon, content);
    container.appendChild(li);
  });
}

/* ==========================================
   LOAD SELECTED PACKAGE
========================================== */

function loadPackage(data) {
  // Browser title
  document.title = `${data.title} | My Travel Switch`;

  // Selected package hero image
  const heroImage = document.getElementById("packageHeroImage");
  heroImage.src = data.image;
  heroImage.alt = data.title;

  // Hero information
  document.getElementById("packageTitle").textContent = data.title;
  document.getElementById("packageDuration").textContent = data.duration;
  document.getElementById("packageHeroPrice").textContent = data.price;

  // Form information
  document.getElementById("formPackageName").textContent = data.title;
  document.getElementById("formPackagePrice").textContent = data.price;

  // Render all package sections
  renderDescription(data);
  renderHighlights(data);
  renderItinerary(data);

  renderList("packageInclusions", data.inclusions, "check");
  renderList("packageExclusions", data.exclusions, "cross");

  // Direct WhatsApp button
  const directMessage = `Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}. Please share more information.`;

  document.getElementById("directWhatsapp").href =
    `https://wa.me/${BALI_WHATSAPP}?text=${encodeURIComponent(directMessage)}`;
}

/* ==========================================
   INVALID PACKAGE
========================================== */

function showInvalidPackage() {
  const main = document.querySelector("main");

  main.innerHTML = `
        <section class="bg-white border border-slate-200 rounded-2xl shadow-sm text-center px-5 py-16 max-w-2xl mx-auto">

            <div class="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
                <i class="fa-solid fa-circle-exclamation text-2xl"></i>
            </div>

            <h1 class="text-2xl font-extrabold text-slate-900 mt-5">
                Package Not Found
            </h1>

            <p class="text-sm text-slate-500 leading-7 mt-3">
                The selected package is unavailable. Please explore our Bali tour packages.
            </p>

            <a href="/tours-packages/bali-tour-package.html"
                class="inline-flex items-center gap-2 mt-6 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold px-6 py-3 rounded-lg transition">

                <i class="fa-solid fa-arrow-left"></i>
                View All Packages

            </a>

        </section>
    `;
}

/* ==========================================
   SET MINIMUM TRAVEL DATE
========================================== */

function setMinimumDate() {
  const dateInput = document.getElementById("travelDate");

  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  dateInput.min = `${year}-${month}-${day}`;
}

/* ==========================================
   WHATSAPP ENQUIRY FORM
========================================== */

function setupEnquiryForm(data) {
  const form = document.getElementById("packageEnquiryForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("customerMobile").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const adults = document.getElementById("adultCount").value;
    const children = document.getElementById("childCount").value;
    const travelDate = document.getElementById("travelDate").value;

    const message = `
Hello My Travel Switch,

I want to enquire about this Bali Tour Package.

PACKAGE DETAILS
Package Name: ${data.title}
Package Price: ${data.price}
Duration: ${data.duration}

TRAVELLER DETAILS
Name: ${name}
Mobile: ${mobile}
Email: ${email}
Adults: ${adults}
Children: ${children}
Travel Date: ${travelDate}

Please share package availability and further details.

Thank you.
        `.trim();

    const whatsappURL = `https://wa.me/${BALI_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener("DOMContentLoaded", function () {
  if (!selectedPackage) {
    showInvalidPackage();
    return;
  }

  loadPackage(selectedPackage);
  setMinimumDate();
  setupEnquiryForm(selectedPackage);
});

