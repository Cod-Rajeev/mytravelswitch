"use strict";

const THAILAND_WHATSAPP="918460188483";

const thailandPackages = {
  "trendy-thailand": {
    title: "Trendy Thailand Tour Package",
    price: "INR 32,000",
    duration: "5 Nights / 6 Days",
    image: "/images/thailand/trendy-thailand.jpg",
    description: [
      "Trendy Thailand Tour Package – 5 Nights / 6 Days",
      "A Bangkok and Pattaya package featuring Coral Island, Alcazar Cabaret, temples, Safari World and floating market experiences.",
      "Stay in 3-star or 4-star hotels with daily breakfast and guided transfers.",
    ],
    highlights: [
      "Bangkok and Pattaya combo",
      "Coral Island speedboat tour",
      "Alcazar Cabaret Show",
      "Wat Pho and Wat Arun",
      "Safari World and Marine Park",
      "Floating market",
      "Shopping streets",
      "Visa assistance",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Bangkok to Pattaya",
        details: [
          "Arrival at Bangkok Suvarnabhumi Airport",
          "Meet local tour representative",
          "Private transfer to Pattaya",
          "Hotel check-in and leisure",
          "Overnight in Pattaya",
        ],
      },
      {
        day: "Day 2",
        title: "Coral Island and Alcazar Show",
        details: [
          "Breakfast at hotel",
          "Speedboat ride to Coral Island",
          "Swimming and snorkeling",
          "Local Indian or Thai lunch",
          "Evening Alcazar Cabaret Show",
          "Overnight in Pattaya",
        ],
      },
      {
        day: "Day 3",
        title: "Pattaya to Bangkok",
        details: [
          "Breakfast and hotel check-out",
          "Transfer to Bangkok",
          "Visit Wat Arun",
          "Visit Wat Pho",
          "Hotel check-in",
          "Shopping or leisure",
        ],
      },
      {
        day: "Day 4",
        title: "Safari World and Marine Park",
        details: [
          "Breakfast at hotel",
          "Full-day Safari World and Marine Park tour",
          "Watch animal and dolphin shows",
          "Buffet lunch",
          "Return to hotel",
        ],
      },
      {
        day: "Day 5",
        title: "Floating Market and Shopping",
        details: [
          "Breakfast at hotel",
          "Visit Damnoen Saduak Floating Market",
          "Explore crafts and street food",
          "Shopping at MBK, Siam Paragon or Indra Market",
          "Overnight in Bangkok",
        ],
      },
      {
        day: "Day 6",
        title: "Departure",
        details: [
          "Breakfast and check-out",
          "Airport transfer",
          "Departure for India",
        ],
      },
    ],
    inclusions: [
      "3-star or 4-star hotel accommodation",
      "Daily breakfast",
      "Two lunches",
      "Airport and city transfers",
      "Coral Island and Alcazar entry",
      "Safari World and Marine Park",
      "Floating market tour",
      "Sightseeing guide",
      "Visa assistance",
    ],
    exclusions: [
      "International airfare",
      "Thailand visa fees unless confirmed",
      "Travel insurance",
      "Personal expenses",
      "Optional nightlife or massage",
      "Meals not mentioned",
    ],
  },
};

function createElement(tag,className,text=""){const el=document.createElement(tag);if(className)el.className=className;if(text)el.textContent=text;return el;}
function renderDescription(data){const c=document.getElementById("packageDescription");c.replaceChildren();data.description.forEach(t=>c.appendChild(createElement("p","",t)));}
function renderHighlights(data){const c=document.getElementById("packageHighlights");c.replaceChildren();data.highlights.forEach(t=>{const i=createElement("div","flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3");i.append(createElement("i","fa-solid fa-circle-check text-sky-600 mt-1 shrink-0"),createElement("span","text-sm text-slate-600 leading-6",t));c.appendChild(i);});}
function renderItinerary(data){const c=document.getElementById("packageItinerary");c.replaceChildren();data.itinerary.forEach(item=>{const card=createElement("div","rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5");const h=createElement("div","flex flex-wrap items-center gap-3 mb-4");h.append(createElement("span","bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg",item.day),createElement("h3","text-base font-bold text-slate-900",item.title));const list=createElement("ul","space-y-3");item.details.forEach(d=>{const li=createElement("li","flex items-start gap-2 text-sm text-slate-600 leading-6");li.append(createElement("i","fa-solid fa-location-dot text-sky-600 mt-1 shrink-0"),createElement("span","",d));list.appendChild(li);});card.append(h,list);c.appendChild(card);});}
function renderList(id,items,type){const c=document.getElementById(id);c.replaceChildren();items.forEach(t=>{const li=createElement("li","flex items-start gap-2");li.append(createElement("i",type==="check"?"fa-solid fa-circle-check text-emerald-500 mt-1":"fa-solid fa-circle-xmark text-rose-500 mt-1"),createElement("span","",t));c.appendChild(li);});}
function loadPackage(data){document.title=`${data.title} | My Travel Switch`;const hero=document.getElementById("packageHeroImage");hero.src=data.image;hero.alt=data.title;document.getElementById("packageTitle").textContent=data.title;document.getElementById("packageDuration").textContent=data.duration;document.getElementById("packageHeroPrice").textContent=data.price;document.getElementById("formPackageName").textContent=data.title;document.getElementById("formPackagePrice").textContent=data.price;renderDescription(data);renderHighlights(data);renderItinerary(data);renderList("packageInclusions",data.inclusions,"check");renderList("packageExclusions",data.exclusions,"cross");document.getElementById("directWhatsapp").href=`https://wa.me/${THAILAND_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;}
function setupEnquiryForm(data){const form=document.getElementById("packageEnquiryForm");form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const v=id=>document.getElementById(id).value.trim();const message=`Hello My Travel Switch,\n\nI want to enquire about this Thailand Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${v("customerName")}\nMobile: ${v("customerMobile")}\nEmail: ${v("customerEmail")}\nAdults: ${v("adultCount")}\nChildren: ${v("childCount")}\nTravel Date: ${v("travelDate")}\n\nPlease share package availability and further details.\n\nThank you.`;window.open(`https://wa.me/${THAILAND_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");};const d=document.getElementById("travelDate");if(d)d.min=new Date().toISOString().split("T")[0];}
const params=new URLSearchParams(window.location.search);const selectedPackage=thailandPackages[params.get("package")];if(selectedPackage){loadPackage(selectedPackage);setupEnquiryForm(selectedPackage);}else{document.querySelector("main").innerHTML='<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/thailand-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';}
