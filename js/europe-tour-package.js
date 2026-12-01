"use strict";

const EUROPE_WHATSAPP="918460188483";
const europePackages = {
  "europe-summer": {
    title: "Europe Summer Tour Package",
    price: "INR 150,000",
    duration: "6 Nights / 7 Days",
    image: "/images/europe/europe-summer.jpg",
    description: [
      "Europe Summer Tour Package",
      "Explore Paris, Lucerne, Venice and Rome on a 7-day European journey.",
      "The itinerary combines iconic landmarks, alpine scenery and memorable cultural experiences.",
    ],
    highlights: [
      "Eiffel Tower and Seine River",
      "Mount Titlis",
      "Venice gondola ride",
      "Trevi Fountain",
      "Roman heritage",
      "Swiss Alps",
      "Paris shopping and leisure",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Paris",
        details: [
          "Arrival at Charles de Gaulle Airport",
          "Hotel check-in",
          "Optional Seine River Cruise or Eiffel Tower visit",
          "Overnight in Paris",
        ],
      },
      {
        day: "Day 2",
        title: "Paris City Tour",
        details: [
          "Visit Eiffel Tower photo stop",
          "Visit Champs-Elysees and Arc de Triomphe",
          "Visit Notre-Dame Cathedral",
          "Optional Louvre Museum",
          "Shopping and leisure",
        ],
      },
      {
        day: "Day 3",
        title: "Paris to Lucerne",
        details: [
          "Scenic train or coach journey to Lucerne",
          "Evening walk across Chapel Bridge",
          "Explore lakeside promenade",
          "Overnight in Lucerne",
        ],
      },
      {
        day: "Day 4",
        title: "Mount Titlis Excursion",
        details: [
          "Full-day excursion via Rotair Cable Car",
          "Enjoy snow activities and Ice Flyer",
          "Return to Lucerne",
          "Overnight stay",
        ],
      },
      {
        day: "Day 5",
        title: "Lucerne to Venice",
        details: [
          "Transfer to Venice",
          "Gondola ride",
          "Stroll through St. Mark's Square",
          "Overnight in Venice or Mestre",
        ],
      },
      {
        day: "Day 6",
        title: "Venice to Rome",
        details: [
          "Morning transfer to Rome",
          "Visit Trevi Fountain",
          "Visit Spanish Steps and Roman Forum",
          "Optional Vatican tour",
        ],
      },
      {
        day: "Day 7",
        title: "Departure",
        details: [
          "Transfer to Rome International Airport",
          "Return flight",
          "End of Europe journey",
        ],
      },
    ],
    inclusions: [
      "6 nights 3-star or 4-star accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Intercity AC coach or train travel",
      "Sightseeing with entry fees",
      "Mount Titlis cable car",
      "Venice gondola ride",
      "Tour manager or guide",
    ],
    exclusions: [
      "International airfare",
      "Visa fees",
      "Travel insurance",
      "Personal expenses",
      "Optional tours",
      "City taxes",
    ],
  },
  "switzerland-honeymoon": {
    title: "Switzerland Honeymoon Tour Packages",
    price: "INR 150,000",
    duration: "8 Nights / 9 Days",
    image: "/images/europe/switzerland-honeymoon.jpg",
    description: [
      "Switzerland Honeymoon Tour Packages",
      "A romantic 9-day journey across Zurich, Lucerne, Interlaken, Zermatt and Geneva.",
      "Includes Swiss rail travel, mountain excursions and scenic lake experiences.",
    ],
    highlights: [
      "Lake Lucerne cruise",
      "Mount Titlis",
      "Jungfraujoch",
      "Gornergrat Railway",
      "Matterhorn views",
      "Lake Geneva",
      "Swiss Travel Pass",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Zurich",
        details: [
          "Arrival at Zurich International Airport",
          "Private hotel transfer",
          "Leisure at Bahnhofstrasse",
          "Overnight in Zurich",
        ],
      },
      {
        day: "Day 2",
        title: "Zurich to Lucerne",
        details: [
          "Train to Lucerne",
          "Visit Chapel Bridge and Old Town",
          "Lion Monument visit",
          "Romantic lake cruise",
        ],
      },
      {
        day: "Day 3",
        title: "Mount Titlis",
        details: [
          "Excursion via Rotair Cable Car",
          "Snow activities and Ice Flyer",
          "Visit Cliff Walk",
          "Return to Lucerne",
        ],
      },
      {
        day: "Day 4",
        title: "Lucerne to Interlaken",
        details: [
          "Scenic train journey",
          "Explore Hohematte Park",
          "Swiss chocolate tasting",
          "Optional paragliding or spa",
        ],
      },
      {
        day: "Day 5",
        title: "Jungfraujoch",
        details: [
          "Cogwheel train excursion",
          "Visit Ice Palace",
          "Sphinx Observatory and Alpine Sensation",
          "Return to Interlaken",
        ],
      },
      {
        day: "Day 6",
        title: "Interlaken to Zermatt",
        details: [
          "Train to Zermatt",
          "Explore car-free village",
          "Matterhorn views",
          "Romantic evening walk",
        ],
      },
      {
        day: "Day 7",
        title: "Gornergrat Railway",
        details: [
          "Ride Gornergrat Bahn",
          "Panoramic glacier and mountain views",
          "Free time for shopping or spa",
        ],
      },
      {
        day: "Day 8",
        title: "Zermatt to Geneva",
        details: [
          "Travel to Geneva",
          "Visit Flower Clock and Jet d'Eau",
          "Old Town visit",
          "Lake Geneva dinner",
        ],
      },
      {
        day: "Day 9",
        title: "Departure",
        details: ["Transfer to Geneva Airport", "Departure"],
      },
    ],
    inclusions: [
      "8 nights 4-star accommodation",
      "Daily breakfast",
      "Swiss Travel Pass or Eurail Pass",
      "Jungfraujoch and Mount Titlis excursions",
      "Gornergrat Railway",
      "Lake Lucerne cruise",
      "Airport transfers",
      "Basic travel insurance",
      "Applicable taxes",
    ],
    exclusions: [
      "International flights",
      "Lunches and dinners",
      "Hotel city taxes",
      "Personal expenses",
      "Optional activities",
      "Schengen visa",
    ],
  },
  "europe-group": {
    title: "Best of Europe Group Tour Package",
    price: "INR 250,000",
    duration: "12 Nights / 13 Days",
    image: "/images/europe/europe-group.jpg",
    description: [
      "Best of Europe Group Tour Package",
      "A comprehensive 13-day group tour through Rome, Pisa, Florence, Venice, Switzerland, Paris and Amsterdam.",
      "Designed for families, friends and first-time Europe travelers.",
    ],
    highlights: [
      "Rome and Vatican",
      "Pisa and Florence",
      "Venice and Murano",
      "Mount Titlis",
      "Jungfraujoch",
      "Eiffel Tower",
      "Amsterdam canal cruise",
      "Tour manager",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Rome",
        details: [
          "Arrival at Rome International Airport",
          "Meet tour manager",
          "Hotel transfer and check-in",
          "Evening at leisure",
        ],
      },
      {
        day: "Day 2",
        title: "Rome and Vatican",
        details: [
          "Rome city tour",
          "Colosseum outside view",
          "Roman Forum and Trevi Fountain",
          "St. Peter's Basilica",
          "Optional Vatican Museums",
        ],
      },
      {
        day: "Day 3",
        title: "Rome to Pisa and Florence",
        details: [
          "Drive to Pisa",
          "Leaning Tower photo stop",
          "Continue to Florence",
          "Piazza della Signoria and Duomo",
          "Ponte Vecchio",
        ],
      },
      {
        day: "Day 4",
        title: "Florence to Venice",
        details: [
          "Drive to Venice",
          "Private boat to St. Mark's Square",
          "St. Mark's Basilica and Bell Tower",
          "Murano glass demonstration",
        ],
      },
      {
        day: "Day 5",
        title: "Venice to Lucerne",
        details: [
          "Scenic drive through Alps",
          "Chapel Bridge and Lion Monument",
          "Lake Lucerne promenade",
          "Overnight in Lucerne",
        ],
      },
      {
        day: "Day 6",
        title: "Mount Titlis",
        details: [
          "Ride Rotair cable car",
          "Ice Flyer and Glacier Park",
          "Return to Lucerne",
        ],
      },
      {
        day: "Day 7",
        title: "Lucerne to Interlaken",
        details: [
          "Transfer to Interlaken",
          "Free day",
          "Optional paragliding or Lake Thun cruise",
        ],
      },
      {
        day: "Day 8",
        title: "Jungfraujoch",
        details: [
          "Cogwheel train excursion",
          "Ice Palace",
          "Sphinx Observatory",
          "Return to Interlaken",
        ],
      },
      {
        day: "Day 9",
        title: "Interlaken to Paris",
        details: [
          "Coach or train to Paris",
          "Hotel check-in",
          "Optional night tour",
        ],
      },
      {
        day: "Day 10",
        title: "Paris City Tour",
        details: [
          "Eiffel Tower second level",
          "Arc de Triomphe and Champs-Elysees",
          "Louvre exterior",
          "Seine cruise option",
        ],
      },
      {
        day: "Day 11",
        title: "Disneyland Paris Option",
        details: [
          "Optional full-day Disneyland",
          "Or free day for shopping",
          "Overnight in Paris",
        ],
      },
      {
        day: "Day 12",
        title: "Paris to Brussels and Amsterdam",
        details: [
          "Drive to Brussels",
          "Visit Atomium and Grand Place",
          "Continue to Amsterdam",
          "Canal cruise",
        ],
      },
      {
        day: "Day 13",
        title: "Departure",
        details: [
          "Breakfast and check-out",
          "Transfer to Amsterdam Airport",
          "End of tour",
        ],
      },
    ],
    inclusions: [
      "12 nights 3-star or 4-star accommodation",
      "Daily buffet breakfast and selected dinners",
      "Guided city tours",
      "Luxury coach or high-speed train",
      "Mount Titlis and Jungfraujoch",
      "Eiffel Tower entry",
      "Visa assistance",
      "Tour manager",
    ],
    exclusions: [
      "International flights",
      "Schengen visa fees",
      "Travel insurance",
      "Personal expenses",
      "Optional Disneyland and gondola",
      "Any unspecified activity",
    ],
  },
  "swiss-france": {
    title: "Best of Swiss and France | FREE Eiffel Tower Summit Access",
    price: "INR 150,000",
    duration: "6 Nights / 7 Days",
    image: "/images/europe/swiss-france.jpg",
    description: [
      "Best of Swiss and France | FREE Eiffel Tower Summit Access",
      "A 7-day Switzerland and France package covering Lucerne, Interlaken, Paris and major alpine highlights.",
      "Includes Swiss rail travel, Jungfraujoch, Mount Titlis and Eiffel Tower summit access.",
    ],
    highlights: [
      "FREE Eiffel Tower Summit",
      "Mount Titlis",
      "Jungfraujoch",
      "Golden Pass Line",
      "Swiss Rail Pass",
      "TGV train",
      "Lake Lucerne",
      "Paris city tour",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Zurich to Lucerne",
        details: [
          "Arrival at Zurich Airport",
          "Train transfer to Lucerne",
          "Hotel check-in",
          "Leisure at Lake Lucerne",
        ],
      },
      {
        day: "Day 2",
        title: "Mount Titlis",
        details: [
          "Breakfast at hotel",
          "Cable car and Rotair to Mount Titlis",
          "Snow activities and Ice Flyer",
          "Return to Lucerne",
        ],
      },
      {
        day: "Day 3",
        title: "Lucerne to Interlaken",
        details: [
          "Golden Pass scenic train",
          "Check-in at Interlaken",
          "Explore Hohematte Park",
          "Optional paragliding or Harder Kulm",
        ],
      },
      {
        day: "Day 4",
        title: "Jungfraujoch",
        details: [
          "Breakfast at hotel",
          "Day trip to Jungfraujoch",
          "Ice Palace and Glacier Plateau",
          "Return to Interlaken",
        ],
      },
      {
        day: "Day 5",
        title: "Interlaken to Paris",
        details: [
          "Travel to Paris via Basel",
          "High-speed TGV journey",
          "Hotel check-in",
          "Evening at leisure",
        ],
      },
      {
        day: "Day 6",
        title: "Paris City Tour",
        details: [
          "Arc de Triomphe and Champs-Elysees",
          "Notre-Dame and Louvre exterior",
          "FREE Eiffel Tower Summit access",
          "Shopping or Disneyland option",
        ],
      },
      {
        day: "Day 7",
        title: "Departure",
        details: [
          "Breakfast and check-out",
          "Airport transfer",
          "Return flight",
        ],
      },
    ],
    inclusions: [
      "3 nights Switzerland accommodation",
      "3 nights Paris accommodation",
      "Daily breakfast",
      "Swiss Rail Pass",
      "Interlaken to Paris TGV ticket",
      "Mount Titlis and Jungfraujoch",
      "Paris city tour",
      "FREE Eiffel Tower Summit",
      "Airport transfers",
    ],
    exclusions: [
      "International airfare",
      "Schengen visa fees",
      "Meals not mentioned",
      "Travel insurance",
      "Personal expenses",
      "Optional Disneyland or Seine cruise",
    ],
  },
};

function createElement(tag,className,text=""){const el=document.createElement(tag);if(className)el.className=className;if(text)el.textContent=text;return el;}
function renderDescription(data){const c=document.getElementById("packageDescription");c.replaceChildren();data.description.forEach(t=>c.appendChild(createElement("p","",t)));}
function renderHighlights(data){const c=document.getElementById("packageHighlights");c.replaceChildren();data.highlights.forEach(t=>{const i=createElement("div","flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3");i.append(createElement("i","fa-solid fa-circle-check text-sky-600 mt-1 shrink-0"),createElement("span","text-sm text-slate-600 leading-6",t));c.appendChild(i);});}
function renderItinerary(data){const c=document.getElementById("packageItinerary");c.replaceChildren();data.itinerary.forEach(item=>{const card=createElement("div","rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5");const h=createElement("div","flex flex-wrap items-center gap-3 mb-4");h.append(createElement("span","bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg",item.day),createElement("h3","text-base font-bold text-slate-900",item.title));const list=createElement("ul","space-y-3");item.details.forEach(d=>{const li=createElement("li","flex items-start gap-2 text-sm text-slate-600 leading-6");li.append(createElement("i","fa-solid fa-location-dot text-sky-600 mt-1 shrink-0"),createElement("span","",d));list.appendChild(li);});card.append(h,list);c.appendChild(card);});}
function renderList(id,items,type){const c=document.getElementById(id);c.replaceChildren();items.forEach(t=>{const li=createElement("li","flex items-start gap-2");li.append(createElement("i",type==="check"?"fa-solid fa-circle-check text-emerald-500 mt-1":"fa-solid fa-circle-xmark text-rose-500 mt-1"),createElement("span","",t));c.appendChild(li);});}
function loadPackage(data){document.title=`${data.title} | My Travel Switch`;const hero=document.getElementById("packageHeroImage");hero.src=data.image;hero.alt=data.title;document.getElementById("packageTitle").textContent=data.title;document.getElementById("packageDuration").textContent=data.duration;document.getElementById("packageHeroPrice").textContent=data.price;document.getElementById("formPackageName").textContent=data.title;document.getElementById("formPackagePrice").textContent=data.price;renderDescription(data);renderHighlights(data);renderItinerary(data);renderList("packageInclusions",data.inclusions,"check");renderList("packageExclusions",data.exclusions,"cross");document.getElementById("directWhatsapp").href=`https://wa.me/${EUROPE_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;}
function setupEnquiryForm(data){const form=document.getElementById("packageEnquiryForm");form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const v=id=>document.getElementById(id).value.trim();const message=`Hello My Travel Switch,\n\nI want to enquire about this Europe Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${v("customerName")}\nMobile: ${v("customerMobile")}\nEmail: ${v("customerEmail")}\nAdults: ${v("adultCount")}\nChildren: ${v("childCount")}\nTravel Date: ${v("travelDate")}\n\nPlease share package availability and further details.\n\nThank you.`;window.open(`https://wa.me/${EUROPE_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");};const d=document.getElementById("travelDate");if(d)d.min=new Date().toISOString().split("T")[0];}
const params=new URLSearchParams(window.location.search);const selectedPackage=europePackages[params.get("package")];if(selectedPackage){loadPackage(selectedPackage);setupEnquiryForm(selectedPackage);}else{document.querySelector("main").innerHTML='<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/europe-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';}
