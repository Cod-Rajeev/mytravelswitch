"use strict";

const BHUTAN_WHATSAPP = "918460188483";
const bhutanPackages = {
  "amazing-bhutan": {
    title: "Amazing Bhutan Tour Package",
    price: "INR 18,599",
    duration: "4 Nights / 5 Days",
    image: "/images/bhutan/amazing-bhutan.jpg",
    description: [
      "Amazing Bhutan Tour Package",
      "Discover the Land of the Thunder Dragon through Thimphu, Paro and the iconic Tiger's Nest Monastery.",
      "The itinerary combines culture, monuments, handicrafts and Himalayan scenery.",
    ],
    highlights: [
      "Thimphu local market",
      "Buddha Dordenma",
      "Memorial Chorten",
      "Tashichho Dzong",
      "Paro National Museum",
      "Rinpung Dzong",
      "Tiger's Nest hike",
      "Visa and permit assistance",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Paro to Thimphu",
        details: [
          "Meet representative at Paro Airport",
          "Scenic drive to Thimphu",
          "Stop at Tachogang Lhakhang Bridge",
          "Hotel check-in",
          "Evening walk around local market",
        ],
      },
      {
        day: "Day 2",
        title: "Thimphu Sightseeing",
        details: [
          "Visit Buddha Dordenma Statue",
          "Visit Memorial Chorten",
          "Visit Folk Heritage Museum",
          "Visit Tashichho Dzong",
          "Explore handicrafts and souvenirs",
        ],
      },
      {
        day: "Day 3",
        title: "Thimphu to Paro",
        details: [
          "Breakfast and drive to Paro",
          "Visit Ta Dzong National Museum",
          "Visit Rinpung Dzong",
          "Explore Drukgyel Dzong ruins",
          "Leisure in Paro town",
        ],
      },
      {
        day: "Day 4",
        title: "Tiger's Nest Hike",
        details: [
          "Early morning hike to Tiger's Nest",
          "Trek through mountain paths",
          "Breathtaking valley views",
          "Return to hotel for rest",
          "Overnight in Paro",
        ],
      },
      {
        day: "Day 5",
        title: "Departure",
        details: [
          "Breakfast and check-out",
          "Transfer to Paro Airport",
          "Departure flight",
        ],
      },
    ],
    inclusions: [
      "3-star accommodation",
      "Daily breakfast and dinner",
      "Sightseeing with local guide",
      "Private vehicle",
      "Entry fees",
      "Permits and visa assistance",
      "Airport transfers",
    ],
    exclusions: [
      "International airfare",
      "Lunches",
      "Personal expenses",
      "Travel insurance",
      "Optional museum visits",
      "Tips",
    ],
  },
  "bhutan-hill-stations": {
    title: "Bhutan Hill Stations Tour Package",
    price: "INR 23,999",
    duration: "6 Nights / 7 Days",
    image: "/images/bhutan/bhutan-hill-stations.jpg",
    description: [
      "Bhutan Hill Stations Tour Package",
      "A scenic 7-day Bhutan journey from Phuentsholing through Thimphu, Punakha and Paro.",
      "The route includes Dochula Pass, monasteries, cultural sights and Tiger's Nest.",
    ],
    highlights: [
      "Phuentsholing",
      "Thimphu sightseeing",
      "Dochula Pass",
      "Punakha Dzong",
      "Chimi Lhakhang",
      "Paro town",
      "Tiger's Nest",
      "Private vehicle",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Phuentsholing",
        details: [
          "Arrival at Bagdogra or NJP",
          "Transfer to Phuentsholing",
          "Complete immigration formalities",
          "Hotel check-in",
          "Overnight stay",
        ],
      },
      {
        day: "Day 2",
        title: "Phuentsholing to Thimphu",
        details: [
          "Scenic drive to Thimphu",
          "Enjoy waterfalls and hillside views",
          "Hotel check-in",
          "Evening walk at Thimphu market",
          "Overnight stay",
        ],
      },
      {
        day: "Day 3",
        title: "Thimphu Sightseeing",
        details: [
          "Visit Buddha Dordenma",
          "Visit Memorial Chorten",
          "Visit Tashichho Dzong",
          "Visit Folk Heritage Museum",
          "Explore craft bazaar and local shops",
        ],
      },
      {
        day: "Day 4",
        title: "Thimphu to Punakha",
        details: [
          "Drive through Dochula Pass",
          "Visit 108 chortens",
          "Visit Punakha Dzong",
          "Visit Chimi Lhakhang",
          "Overnight in Punakha",
        ],
      },
      {
        day: "Day 5",
        title: "Punakha to Paro",
        details: [
          "Scenic drive to Paro",
          "Hotel check-in and rest",
          "Visit Rinpung Dzong",
          "Explore Paro town and cafes",
          "Overnight stay",
        ],
      },
      {
        day: "Day 6",
        title: "Tiger's Nest Hike",
        details: [
          "Early morning hike to Tiger's Nest",
          "3 to 4 hour trek",
          "Optional horse ride halfway",
          "Evening at leisure",
          "Overnight in Paro",
        ],
      },
      {
        day: "Day 7",
        title: "Departure",
        details: [
          "Early transfer to Phuentsholing",
          "Proceed to Bagdogra or NJP",
          "End of Bhutan journey",
        ],
      },
    ],
    inclusions: [
      "6 nights accommodation",
      "Daily breakfast and dinner",
      "Private vehicle",
      "Local English-speaking guide",
      "Permit fees and road taxes",
      "Monument entry fees",
      "Hotel taxes",
    ],
    exclusions: [
      "Airfare or train fare",
      "Lunches",
      "Personal snacks and drinks",
      "Travel insurance",
      "Tips",
      "Optional horse rides",
      "Weather or strike-related costs",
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
    `https://wa.me/${BHUTAN_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;
}
function setupEnquiryForm(data) {
  const form = document.getElementById("packageEnquiryForm");
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const v = (id) => document.getElementById(id).value.trim();
    const message = `Hello My Travel Switch,\n\nI want to enquire about this Bhutan Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${v("customerName")}\nMobile: ${v("customerMobile")}\nEmail: ${v("customerEmail")}\nAdults: ${v("adultCount")}\nChildren: ${v("childCount")}\nTravel Date: ${v("travelDate")}\n\nPlease share package availability and further details.\n\nThank you.`;
    window.open(
      `https://wa.me/${BHUTAN_WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const d = document.getElementById("travelDate");
  if (d) d.min = new Date().toISOString().split("T")[0];
}
const params = new URLSearchParams(window.location.search);
const selectedPackage = bhutanPackages[params.get("package")];
if (selectedPackage) {
  loadPackage(selectedPackage);
  setupEnquiryForm(selectedPackage);
} else {
  document.querySelector("main").innerHTML =
    '<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/bhutan-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';
}
