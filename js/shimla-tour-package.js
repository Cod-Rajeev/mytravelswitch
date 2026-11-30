"use strict";

const SHIMLA_WHATSAPP = "918460188483";

const shimlaPackages = {
  "best-shimla-manali": {
    title: "Best Shimla Manali Tour Package",
    price: "INR 12,999",
    duration: "4 Nights / 5 Days",
    image: "/images/shimla/best-shimla-manali.jpg",
    description: [
      "Best Shimla Manali Tour Package",
      "Explore Shimla and Manali on a scenic 4-night, 5-day Himachal holiday.",
      "The itinerary includes Kufri, Kullu Valley, Pandoh Dam, Manali sightseeing and Solang Valley.",
    ],
    highlights: [
      "Two nights in Shimla",
      "Two nights in Manali",
      "Kufri excursion",
      "Himalayan Nature Park",
      "Kullu Valley",
      "Manali local sightseeing",
      "Solang Valley",
      "Private transfers",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Delhi to Shimla",
        details: [
          "Depart Delhi early morning by private cab or Volvo",
          "Enjoy scenic views of the Shivalik Hills",
          "Check-in at the hotel",
          "Evening at leisure and overnight stay",
        ],
      },
      {
        day: "Day 2",
        title: "Shimla Local Sightseeing and Kufri",
        details: [
          "Excursion to Kufri",
          "Visit Himalayan Nature Park",
          "Optional horse riding",
          "Visit The Ridge, Mall Road, Christ Church and Jakhoo Temple",
          "Overnight stay in Shimla",
        ],
      },
      {
        day: "Day 3",
        title: "Shimla to Manali via Kullu",
        details: [
          "After breakfast, drive to Manali",
          "En route visit Pandoh Dam",
          "Visit Sundernagar Lake and Kullu Valley",
          "Optional river rafting",
          "Overnight stay in Manali",
        ],
      },
      {
        day: "Day 4",
        title: "Manali Local Sightseeing",
        details: [
          "Visit Hadimba Devi Temple",
          "Visit Manu Temple and Vashisht Hot Springs",
          "Visit Tibetan Monastery and Van Vihar",
          "Evening at Mall Road",
          "Overnight stay in Manali",
        ],
      },
      {
        day: "Day 5",
        title: "Solang Valley and Departure",
        details: [
          "After breakfast, visit Solang Valley",
          "Optional paragliding, zorbing and ropeway rides",
          "Return to the hotel",
          "Check-out and depart for Delhi",
        ],
      },
    ],
    inclusions: [
      "4 nights accommodation",
      "2 nights in Shimla and 2 nights in Manali",
      "Daily breakfast and dinner",
      "Private vehicle for transfers and sightseeing",
      "Applicable taxes",
    ],
    exclusions: [
      "Airfare or train fare",
      "Adventure activity charges",
      "Monument and park entry fees",
      "Personal expenses",
      "Services not mentioned",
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
  document.getElementById("directWhatsapp").href=`https://wa.me/${SHIMLA_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;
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
    const message=`Hello My Travel Switch,\n\nI want to enquire about this Shimla Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}\nAdults: ${adults}\nChildren: ${children}\nTravel Date: ${travelDate}\n\nPlease share package availability and further details.\n\nThank you.`;
    window.open(`https://wa.me/${SHIMLA_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  };
  const date=document.getElementById("travelDate");
  if(date) date.min=new Date().toISOString().split("T")[0];
}

const params=new URLSearchParams(window.location.search);
const selectedPackage=shimlaPackages[params.get("package")];

if(selectedPackage){
  loadPackage(selectedPackage);
  setupEnquiryForm(selectedPackage);
}else{
  document.querySelector("main").innerHTML='<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/shimla-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';
}
