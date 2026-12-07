"use strict";

const KASHMIR_WHATSAPP = "919811677746";

const kashmirPackages = {
  "best-kashmir": {
    title: "Best of Kashmir | FREE Shikara Ride",
    price: "INR 15,000",
    duration: "5 Nights / 6 Days",
    image: "/images/kashmir/best-kashmir.jpg",
    description: [
      "Best of Kashmir with FREE Shikara Ride",
      "Experience Kashmir's lakes, valleys and snow destinations on this 5-night, 6-day journey from Delhi.",
      "The package combines Srinagar, Sonamarg, Gulmarg and Pahalgam with private transfers and sightseeing.",
    ],
    highlights: [
      "FREE Shikara ride on Dal Lake",
      "Sonamarg excursion",
      "Gulmarg Gondola and snow activities",
      "Pahalgam valleys",
      "Mughal Gardens",
      "Private transfers",
      "Hotel or houseboat stay",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Srinagar and Shikara Ride",
        details: [
          "Meet and greet at Srinagar Airport",
          "Transfer to hotel or houseboat",
          "FREE Shikara ride on Dal Lake",
          "Dinner and overnight stay in Srinagar",
        ],
      },
      {
        day: "Day 2",
        title: "Sonamarg Excursion",
        details: [
          "Breakfast at hotel",
          "Full-day excursion to Sonamarg",
          "Optional pony ride to Thajiwas Glacier",
          "Return to Srinagar",
        ],
      },
      {
        day: "Day 3",
        title: "Srinagar to Gulmarg",
        details: [
          "Drive to Gulmarg",
          "Enjoy the Gulmarg Gondola",
          "Seasonal snow activities",
          "Dinner and overnight stay",
        ],
      },
      {
        day: "Day 4",
        title: "Gulmarg to Pahalgam",
        details: [
          "Drive to Pahalgam",
          "Visit saffron fields and Awantipura ruins",
          "Optional Aru and Betaab Valley sightseeing",
          "Overnight stay in Pahalgam",
        ],
      },
      {
        day: "Day 5",
        title: "Srinagar and Local Sightseeing",
        details: [
          "Return to Srinagar",
          "Visit Nishat Bagh, Shalimar Bagh and Chashme Shahi",
          "Visit Jamia Masjid and Hazratbal Shrine",
          "Explore local markets",
        ],
      },
      {
        day: "Day 6",
        title: "Departure from Srinagar",
        details: [
          "Breakfast and check-out",
          "Transfer to Srinagar Airport",
          "End of journey",
        ],
      },
    ],
    inclusions: [
      "5 nights hotel or houseboat accommodation",
      "Daily breakfast and dinner",
      "FREE Shikara ride on Dal Lake",
      "Private transfers and sightseeing",
      "Professional travel support",
    ],
    exclusions: [
      "Flight or train fare",
      "Gondola ride charges",
      "Pony rides and adventure activities",
      "Entry fees",
      "Personal expenses",
      "Travel insurance",
    ],
  },
  "kashmir-getaway": {
    title: "Getaway to Kashmir Tour Package",
    price: "INR 16,000",
    duration: "3 Nights / 4 Days",
    image: "/images/kashmir/kashmir-getaway.jpg",
    description: [
      "Getaway to Kashmir Tour Package",
      "A short 3-night Kashmir escape covering Srinagar, Gulmarg and Pahalgam.",
      "Enjoy a Shikara ride, mountain excursions and private transfers.",
    ],
    highlights: [
      "Dal Lake Shikara ride",
      "Gulmarg excursion",
      "Gondola ride option",
      "Pahalgam excursion",
      "Saffron fields",
      "Avantipur ruins",
      "Private vehicle",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Srinagar",
        details: [
          "Arrival at Srinagar Airport",
          "Transfer and hotel or houseboat check-in",
          "Shikara ride on Dal Lake",
          "Evening at leisure",
        ],
      },
      {
        day: "Day 2",
        title: "Gulmarg Excursion",
        details: [
          "Breakfast at hotel",
          "Drive to Gulmarg",
          "Visit scenic meadows",
          "Optional Gondola ride to Khilanmarg",
          "Return to Srinagar",
        ],
      },
      {
        day: "Day 3",
        title: "Pahalgam Excursion",
        details: [
          "Breakfast and drive to Pahalgam",
          "Visit saffron fields and Avantipur ruins",
          "Optional horse riding or Aru and Betaab Valley",
          "Return to Srinagar",
        ],
      },
      {
        day: "Day 4",
        title: "Departure",
        details: [
          "Breakfast and check-out",
          "Transfer to Srinagar Airport",
          "End of trip",
        ],
      },
    ],
    inclusions: [
      "3 nights hotel or houseboat accommodation",
      "Daily breakfast and dinner",
      "Private transfers and sightseeing",
      "Shikara ride on Dal Lake",
      "Applicable taxes",
    ],
    exclusions: [
      "Airfare or train fare",
      "Gondola ride charges",
      "Monument and park entry fees",
      "Personal expenses",
      "Any service not mentioned",
    ],
  },
};

function createElement(tag,className,text="") {
  const element=document.createElement(tag);
  if(className) element.className=className;
  if(text) element.textContent=text;
  return element;
}

function renderDescription(data) {
  const container=document.getElementById("packageDescription");
  container.replaceChildren();
  data.description.forEach(text=>container.appendChild(createElement("p","",text)));
}

function renderHighlights(data) {
  const container=document.getElementById("packageHighlights");
  container.replaceChildren();
  data.highlights.forEach(text=>{
    const item=createElement("div","flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3");
    item.append(createElement("i","fa-solid fa-circle-check text-sky-600 mt-1 shrink-0"),createElement("span","text-sm text-slate-600 leading-6",text));
    container.appendChild(item);
  });
}

function renderItinerary(data) {
  const container=document.getElementById("packageItinerary");
  container.replaceChildren();
  data.itinerary.forEach(item=>{
    const card=createElement("div","rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5");
    const heading=createElement("div","flex flex-wrap items-center gap-3 mb-4");
    heading.append(createElement("span","bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg",item.day),createElement("h3","text-base font-bold text-slate-900",item.title));
    const list=createElement("ul","space-y-3");
    item.details.forEach(detail=>{
      const li=createElement("li","flex items-start gap-2 text-sm text-slate-600 leading-6");
      li.append(createElement("i","fa-solid fa-location-dot text-sky-600 mt-1 shrink-0"),createElement("span","",detail));
      list.appendChild(li);
    });
    card.append(heading,list);
    container.appendChild(card);
  });
}

function renderList(id,items,type) {
  const container=document.getElementById(id);
  container.replaceChildren();
  items.forEach(text=>{
    const li=createElement("li","flex items-start gap-2");
    li.append(createElement("i",type==="check"?"fa-solid fa-circle-check text-emerald-500 mt-1":"fa-solid fa-circle-xmark text-rose-500 mt-1"),createElement("span","",text));
    container.appendChild(li);
  });
}

function loadPackage(data) {
  document.title=`${data.title} | My Travel Switch`;
  const hero=document.getElementById("packageHeroImage");
  hero.src=data.image;
  hero.alt=data.title;
  document.getElementById("packageTitle").textContent=data.title;
  document.getElementById("packageDuration").textContent=data.duration;
  document.getElementById("packageHeroPrice").textContent=data.price;
  document.getElementById("formPackageName").textContent=data.title;
  document.getElementById("formPackagePrice").textContent=data.price;
  renderDescription(data);
  renderHighlights(data);
  renderItinerary(data);
  renderList("packageInclusions",data.inclusions,"check");
  renderList("packageExclusions",data.exclusions,"cross");
  document.getElementById("directWhatsapp").href=`https://wa.me/${KASHMIR_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;
}

function setupEnquiryForm(data) {
  const form=document.getElementById("packageEnquiryForm");
  form.onsubmit=event=>{
    event.preventDefault();
    if(!form.reportValidity()) return;
    const name=document.getElementById("customerName").value.trim();
    const mobile=document.getElementById("customerMobile").value.trim();
    const email=document.getElementById("customerEmail").value.trim();
    const adults=document.getElementById("adultCount").value;
    const children=document.getElementById("childCount").value;
    const travelDate=document.getElementById("travelDate").value;
    const message=`Hello My Travel Switch,\n\nI want to enquire about this Kashmir Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}\nAdults: ${adults}\nChildren: ${children}\nTravel Date: ${travelDate}\n\nPlease share package availability and further details.\n\nThank you.`;
    window.open(`https://wa.me/${KASHMIR_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  };
  const date=document.getElementById("travelDate");
  if(date) date.min=new Date().toISOString().split("T")[0];
}

const params=new URLSearchParams(window.location.search);
const selectedPackage=kashmirPackages[params.get("package")];

if(selectedPackage){
  loadPackage(selectedPackage);
  setupEnquiryForm(selectedPackage);
}else{
  document.querySelector("main").innerHTML='<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/kashmir-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';
}
