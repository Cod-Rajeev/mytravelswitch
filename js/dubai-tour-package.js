"use strict";

const DUBAI_WHATSAPP = "919811677746";
const dubaiPackages = {
  "dubai-best-seller": {
    title: "Best Selling Dubai Tour Package",
    price: "INR 24,000",
    duration: "3 Nights / 4 Days",
    image: "/images/dubai/dubai-best-seller.jpg",
    description: [
      "Best Selling Dubai Tour Package",
      "A short Dubai holiday covering a Dhow Cruise, city sightseeing, Burj Khalifa and desert safari.",
      "The package includes 3 nights accommodation in a 3-star hotel with breakfast.",
    ],
    highlights: [
      "Dhow Cruise dinner",
      "Dubai city tour",
      "Burj Al Arab",
      "Palm Jumeirah",
      "Burj Khalifa 124th and 125th floors",
      "Desert safari",
      "Camel ride and sandboarding",
      "BBQ dinner",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival and Dhow Cruise",
        details: [
          "Arrival at Dubai International Airport",
          "Hotel transfer and check-in",
          "Evening Dhow Cruise dinner",
          "Live entertainment and Dubai Creek views",
          "Overnight stay",
        ],
      },
      {
        day: "Day 2",
        title: "Dubai City and Burj Khalifa",
        details: [
          "Half-day Dubai city tour",
          "Visit Jumeirah Mosque, Burj Al Arab and Palm Jumeirah",
          "Visit Atlantis The Palm and Dubai Mall",
          "Visit Dubai Museum",
          "Burj Khalifa 124th and 125th floors",
          "Leisure evening",
        ],
      },
      {
        day: "Day 3",
        title: "Desert Safari",
        details: [
          "Morning at leisure or shopping",
          "Dune bashing in 4x4 vehicle",
          "Camel riding and sandboarding",
          "Henna painting",
          "BBQ dinner with belly dance and Tanoura show",
          "Overnight stay",
        ],
      },
      {
        day: "Day 4",
        title: "Departure",
        details: [
          "Breakfast and check-out",
          "Airport transfer",
          "Return flight",
        ],
      },
    ],
    inclusions: [
      "3 nights 3-star hotel accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Dhow Cruise with buffet dinner",
      "Half-day Dubai city tour",
      "Burj Khalifa 124th and 125th floor tickets",
      "Desert Safari with BBQ dinner",
      "AC sightseeing transfers",
    ],
    exclusions: [
      "Airfare",
      "UAE visa fees",
      "Lunches",
      "Personal expenses",
      "Tourism Dirham fee",
      "Any service not mentioned",
    ],
  },
  "dubai-abu-dhabi": {
    title: "Dubai & Abu Dhabi Delights",
    price: "INR 40,999",
    duration: "5 Nights / 6 Days",
    image: "/images/dubai/dubai-abu-dhabi.jpg",
    description: [
      "Dubai & Abu Dhabi Delights",
      "An affordable 6-day UAE journey covering Dubai and Abu Dhabi attractions.",
      "The package includes stays, flights, transfers and sightseeing as described by the travel team.",
    ],
    highlights: [
      "Dubai Marina Dhow Cruise",
      "Burj Khalifa",
      "Dubai City Tour",
      "Desert Safari",
      "Abu Dhabi Grand Mosque",
      "Ferrari World",
      "Miracle Garden",
      "Global Village",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Dubai",
        details: [
          "Arrival at Dubai International Airport",
          "Hotel transfer and check-in",
          "Dubai Marina Dhow Cruise",
          "Buffet dinner and live entertainment",
          "Overnight stay",
        ],
      },
      {
        day: "Day 2",
        title: "Dubai City and Burj Khalifa",
        details: [
          "Visit Burj Al Arab and Jumeirah Beach",
          "Visit Palm Jumeirah and Dubai Museum",
          "Burj Khalifa 124th-floor entry",
          "Dubai Mall and Fountain Show",
          "Overnight stay",
        ],
      },
      {
        day: "Day 3",
        title: "Desert Safari",
        details: [
          "Morning shopping and relaxation",
          "Afternoon dune bashing",
          "Camel ride",
          "Tanoura dance",
          "BBQ dinner",
          "Overnight stay",
        ],
      },
      {
        day: "Day 4",
        title: "Abu Dhabi and Ferrari World",
        details: [
          "Drive to Abu Dhabi",
          "Visit Sheikh Zayed Grand Mosque",
          "Visit Emirates Palace and Qasr Al Watan",
          "Entry to Ferrari World",
          "Overnight stay in Dubai",
        ],
      },
      {
        day: "Day 5",
        title: "Miracle Garden and Global Village",
        details: [
          "Visit Dubai Miracle Garden",
          "Visit Butterfly Garden",
          "Evening at Global Village",
          "Shopping and cultural shows",
          "Overnight stay",
        ],
      },
      {
        day: "Day 6",
        title: "Departure",
        details: [
          "Leisure shopping at Gold Souk and Meena Bazaar",
          "Transfer to Dubai Airport",
          "Departure",
        ],
      },
    ],
    inclusions: [
      "5 nights hotel accommodation",
      "Daily breakfast and dinners",
      "Dubai and Abu Dhabi sightseeing",
      "Burj Khalifa tickets",
      "Desert Safari",
      "Airport transfers",
      "Selected attraction tickets",
    ],
    exclusions: [
      "Personal expenses",
      "Visa fees if not confirmed",
      "Lunches",
      "Optional attractions",
      "Tourism Dirham fee",
      "Services not mentioned",
    ],
  },
};

function createElement(tag, className, text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}
function renderDescription(data) {
  const c = document.getElementById("packageDescription");
  c.replaceChildren();
  data.description.forEach((t) => c.appendChild(createElement("p", "", t)));
}
function renderHighlights(data) {
  const c = document.getElementById("packageHighlights");
  c.replaceChildren();
  data.highlights.forEach((t) => {
    const i = createElement(
      "div",
      "flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3",
    );
    i.append(
      createElement("i", "fa-solid fa-circle-check text-sky-600 mt-1 shrink-0"),
      createElement("span", "text-sm text-slate-600 leading-6", t),
    );
    c.appendChild(i);
  });
}
function renderItinerary(data) {
  const c = document.getElementById("packageItinerary");
  c.replaceChildren();
  data.itinerary.forEach((item) => {
    const card = createElement(
      "div",
      "rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5",
    );
    const h = createElement("div", "flex flex-wrap items-center gap-3 mb-4");
    h.append(
      createElement(
        "span",
        "bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg",
        item.day,
      ),
      createElement("h3", "text-base font-bold text-slate-900", item.title),
    );
    const list = createElement("ul", "space-y-3");
    item.details.forEach((d) => {
      const li = createElement(
        "li",
        "flex items-start gap-2 text-sm text-slate-600 leading-6",
      );
      li.append(
        createElement(
          "i",
          "fa-solid fa-location-dot text-sky-600 mt-1 shrink-0",
        ),
        createElement("span", "", d),
      );
      list.appendChild(li);
    });
    card.append(h, list);
    c.appendChild(card);
  });
}
function renderList(id, items, type) {
  const c = document.getElementById(id);
  c.replaceChildren();
  items.forEach((t) => {
    const li = createElement("li", "flex items-start gap-2");
    li.append(
      createElement(
        "i",
        type === "check"
          ? "fa-solid fa-circle-check text-emerald-500 mt-1"
          : "fa-solid fa-circle-xmark text-rose-500 mt-1",
      ),
      createElement("span", "", t),
    );
    c.appendChild(li);
  });
}
function loadPackage(data) {
  document.title = `${data.title} | My Travel Switch`;
  const hero = document.getElementById("packageHeroImage");
  hero.src = data.image;
  hero.alt = data.title;
  document.getElementById("packageTitle").textContent = data.title;
  document.getElementById("packageDuration").textContent = data.duration;
  document.getElementById("packageHeroPrice").textContent = data.price;
  document.getElementById("formPackageName").textContent = data.title;
  document.getElementById("formPackagePrice").textContent = data.price;
  renderDescription(data);
  renderHighlights(data);
  renderItinerary(data);
  renderList("packageInclusions", data.inclusions, "check");
  renderList("packageExclusions", data.exclusions, "cross");
  document.getElementById("directWhatsapp").href =
    `https://wa.me/${DUBAI_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;
}
function setupEnquiryForm(data) {
  const form = document.getElementById("packageEnquiryForm");
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const v = (id) => document.getElementById(id).value.trim();
    const message = `Hello My Travel Switch,\n\nI want to enquire about this Dubai Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${v("customerName")}\nMobile: ${v("customerMobile")}\nEmail: ${v("customerEmail")}\nAdults: ${v("adultCount")}\nChildren: ${v("childCount")}\nTravel Date: ${v("travelDate")}\n\nPlease share package availability and further details.\n\nThank you.`;
    window.open(
      `https://wa.me/${DUBAI_WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const d = document.getElementById("travelDate");
  if (d) d.min = new Date().toISOString().split("T")[0];
}
const params = new URLSearchParams(window.location.search);
const selectedPackage = dubaiPackages[params.get("package")];
if (selectedPackage) {
  loadPackage(selectedPackage);
  setupEnquiryForm(selectedPackage);
} else {
  document.querySelector("main").innerHTML =
    '<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/dubai-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';
}
