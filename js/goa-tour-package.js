"use strict";

const GOA_WHATSAPP="919811677746";

const goaPackages = {
  "goa-family": {
    title: "Best Goa Family Tour Package",
    price: "INR 19,999",
    duration: "6 Nights / 7 Days",
    image: "/images/goa/goa-family.jpg",
    description: [
      "Best Goa Family Tour Package",
      "A family holiday in Goa with beach leisure, North and South Goa sightseeing and optional activities.",
      "A general 4-night, 5-day itinerary is provided below and can be customized by the travel team.",
    ],
    highlights: [
      "North Goa beaches",
      "Fort Aguada",
      "Calangute and Baga",
      "Anjuna Beach",
      "South Goa temples",
      "Old Goa churches",
      "Colva Beach",
      "Optional water sports and river cruise",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Goa",
        details: [
          "Arrival and airport or railway station transfer",
          "Hotel check-in",
          "Evening at leisure",
          "Explore nearby beaches or local markets",
        ],
      },
      {
        day: "Day 2",
        title: "North Goa Sightseeing",
        details: [
          "Visit Calangute Beach",
          "Visit Baga Beach",
          "Explore Anjuna Beach",
          "Visit Fort Aguada",
          "Optional water sports",
        ],
      },
      {
        day: "Day 3",
        title: "South Goa Exploration",
        details: [
          "Visit Shri Manguesh Temple",
          "Visit Shri Shantadurga Temple",
          "Explore Basilica of Bom Jesus",
          "Visit Se Cathedral",
          "Relax at Colva Beach",
        ],
      },
      {
        day: "Day 4",
        title: "Leisure Day",
        details: [
          "Optional water sports",
          "Optional spice plantation tour",
          "Optional river cruise",
          "Free time for family activities",
        ],
      },
      {
        day: "Day 5",
        title: "Departure",
        details: [
          "Breakfast and hotel check-out",
          "Airport or railway station transfer",
          "Journey back home",
        ],
      },
    ],
    inclusions: [
      "Hotel accommodation",
      "North and South Goa sightseeing",
      "Private or shared transfers",
      "Breakfast",
      "Applicable taxes",
    ],
    exclusions: [
      "Airfare or train fare",
      "Personal expenses",
      "Entry fees",
      "Water sports",
      "Spice plantation and river cruise",
      "Any service not mentioned",
    ],
  },
};

function createElement(tag,className,text=""){const el=document.createElement(tag);if(className)el.className=className;if(text)el.textContent=text;return el;}
function renderDescription(data){const c=document.getElementById("packageDescription");c.replaceChildren();data.description.forEach(t=>c.appendChild(createElement("p","",t)));}
function renderHighlights(data){const c=document.getElementById("packageHighlights");c.replaceChildren();data.highlights.forEach(t=>{const i=createElement("div","flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3");i.append(createElement("i","fa-solid fa-circle-check text-sky-600 mt-1 shrink-0"),createElement("span","text-sm text-slate-600 leading-6",t));c.appendChild(i);});}
function renderItinerary(data){const c=document.getElementById("packageItinerary");c.replaceChildren();data.itinerary.forEach(item=>{const card=createElement("div","rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5");const h=createElement("div","flex flex-wrap items-center gap-3 mb-4");h.append(createElement("span","bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg",item.day),createElement("h3","text-base font-bold text-slate-900",item.title));const list=createElement("ul","space-y-3");item.details.forEach(d=>{const li=createElement("li","flex items-start gap-2 text-sm text-slate-600 leading-6");li.append(createElement("i","fa-solid fa-location-dot text-sky-600 mt-1 shrink-0"),createElement("span","",d));list.appendChild(li);});card.append(h,list);c.appendChild(card);});}
function renderList(id,items,type){const c=document.getElementById(id);c.replaceChildren();items.forEach(t=>{const li=createElement("li","flex items-start gap-2");li.append(createElement("i",type==="check"?"fa-solid fa-circle-check text-emerald-500 mt-1":"fa-solid fa-circle-xmark text-rose-500 mt-1"),createElement("span","",t));c.appendChild(li);});}
function loadPackage(data){document.title=`${data.title} | My Travel Switch`;const hero=document.getElementById("packageHeroImage");hero.src=data.image;hero.alt=data.title;document.getElementById("packageTitle").textContent=data.title;document.getElementById("packageDuration").textContent=data.duration;document.getElementById("packageHeroPrice").textContent=data.price;document.getElementById("formPackageName").textContent=data.title;document.getElementById("formPackagePrice").textContent=data.price;renderDescription(data);renderHighlights(data);renderItinerary(data);renderList("packageInclusions",data.inclusions,"check");renderList("packageExclusions",data.exclusions,"cross");document.getElementById("directWhatsapp").href=`https://wa.me/${GOA_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;}
function setupEnquiryForm(data){const form=document.getElementById("packageEnquiryForm");form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const v=id=>document.getElementById(id).value.trim();const message=`Hello My Travel Switch,\n\nI want to enquire about this Goa Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${v("customerName")}\nMobile: ${v("customerMobile")}\nEmail: ${v("customerEmail")}\nAdults: ${v("adultCount")}\nChildren: ${v("childCount")}\nTravel Date: ${v("travelDate")}\n\nPlease share package availability and further details.\n\nThank you.`;window.open(`https://wa.me/${GOA_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");};const d=document.getElementById("travelDate");if(d)d.min=new Date().toISOString().split("T")[0];}
const params=new URLSearchParams(window.location.search);const selectedPackage=goaPackages[params.get("package")];if(selectedPackage){loadPackage(selectedPackage);setupEnquiryForm(selectedPackage);}else{document.querySelector("main").innerHTML='<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/goa-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';}
