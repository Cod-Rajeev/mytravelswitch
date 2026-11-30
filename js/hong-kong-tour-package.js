"use strict";

const HONG_KONG_WHATSAPP = "918460188483";
const hongKongPackages = {
    "hong-kong-family-disneyland": {
        title: "Hong Kong Family Tour Package with Disneyland Stay",
        price: "INR 45,999",
        duration: "5 Nights / 6 Days",
        image: "/images/tours-packages/hong-kong.avif",
        description: [
            "Experience Hong Kong with your family, combining city sightseeing, Ocean Park and two magical days at Disneyland.",
            "Stay for three nights in Hong Kong city and two nights at a Disneyland hotel, with daily breakfast and private transfers."
        ],
        highlights: [
            "3 nights in Hong Kong city and 2 nights at Disneyland Resort",
            "Hong Kong city tour with a one-way Victoria Peak tram ride",
            "Full-day Ocean Park admission",
            "Two-day Hong Kong Disneyland pass",
            "Private airport and hotel transfers",
            "English-speaking guide for the city tour",
            "Visa assistance and consultation"
        ],
        itinerary: [
            {
                day: "Day 1",
                title: "Arrive in Hong Kong",
                details: [
                    "Arrive at Hong Kong International Airport and meet the local representative.",
                    "Private transfer to the centrally located hotel.",
                    "Evening at leisure; overnight stay in Hong Kong."
                ]
            },
            {
                day: "Day 2",
                title: "Hong Kong City Tour",
                details: [
                    "Half-day guided tour to Victoria Peak with one-way tram ride.",
                    "Visit Aberdeen Fishing Village and Repulse Bay.",
                    "Stop at a jewelry factory and souvenir shop; afternoon free for shopping or optional Sky100 or Madame Tussauds visit.",
                    "Overnight stay in Hong Kong."
                ]
            },
            {
                day: "Day 3",
                title: "Ocean Park",
                details: [
                    "Enjoy a full day at Ocean Park with its rides, shows and animal attractions.",
                    "Return to the hotel in the evening; overnight stay in Hong Kong."
                ]
            },
            {
                day: "Day 4",
                title: "Transfer to Disneyland Resort",
                details: [
                    "Check out after breakfast and transfer to the Disneyland Resort hotel.",
                    "Explore Hong Kong Disneyland, its themed lands, parades and shows.",
                    "Overnight stay at a Disneyland hotel."
                ]
            },
            {
                day: "Day 5",
                title: "Full Day at Disneyland",
                details: [
                    "Spend a full day at Hong Kong Disneyland with the included park pass.",
                    "Enjoy attractions such as Hyperspace Mountain and It's a Small World, and the nighttime fireworks show.",
                    "Overnight stay at a Disneyland hotel."
                ]
            },
            {
                day: "Day 6",
                title: "Departure",
                details: [
                    "Check out after breakfast and take a private transfer to Hong Kong International Airport."
                ]
            }
        ],
        inclusions: [
            "3 nights in Hong Kong city and 2 nights in a Disneyland hotel",
            "Daily breakfast",
            "Full-day Disneyland passes for 2 days",
            "Ocean Park tickets",
            "Transfers in a private air-conditioned vehicle",
            "Hong Kong city tour with an English-speaking guide",
            "Airport pick-up and drop-off",
            "Visa assistance and consultation"
        ],
        exclusions: [
            "International airfare",
            "Lunches and dinners not mentioned in the inclusions",
            "Visa fees and travel insurance unless confirmed in the final quote",
            "Personal expenses and optional attractions",
            "Any service not specifically listed as included"
        ]
    }
};

function getElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Required package page element not found: ${id}`);
    }
    return element;
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

function renderDescription(data) {
    const container = getElement("packageDescription");
    container.replaceChildren(...data.description.map(text => createElement("p", "", text)));
}

function renderHighlights(data) {
    const container = getElement("packageHighlights");
    container.replaceChildren(...data.highlights.map(text => {
        const item = createElement("div", "flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3");
        item.append(
            createElement("i", "fa-solid fa-circle-check text-sky-600 mt-1 shrink-0"),
            createElement("span", "text-sm text-slate-600 leading-6", text)
        );
        return item;
    }));
}

function renderItinerary(data) {
    const container = getElement("packageItinerary");
    container.replaceChildren(...data.itinerary.map(item => {
        const card = createElement("div", "rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5");
        const heading = createElement("div", "flex flex-wrap items-center gap-3 mb-4");
        heading.append(
            createElement("span", "bg-sky-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg", item.day),
            createElement("h3", "text-base font-bold text-slate-900", item.title)
        );
        const list = createElement("ul", "space-y-3");
        item.details.forEach(detail => {
            const row = createElement("li", "flex items-start gap-2 text-sm text-slate-600 leading-6");
            row.append(
                createElement("i", "fa-solid fa-location-dot text-sky-600 mt-1 shrink-0"),
                createElement("span", "", detail)
            );
            list.appendChild(row);
        });
        card.append(heading, list);
        return card;
    }));
}

function renderList(id, items, type) {
    const container = getElement(id);
    const iconClass = type === "check"
        ? "fa-solid fa-circle-check text-emerald-500 mt-1"
        : "fa-solid fa-circle-xmark text-rose-500 mt-1";
    container.replaceChildren(...items.map(text => {
        const item = createElement("li", "flex items-start gap-2");
        item.append(createElement("i", iconClass), createElement("span", "", text));
        return item;
    }));
}

function loadPackage(data) {
    document.title = `${data.title} | My Travel Switch`;
    const hero = getElement("packageHeroImage");
    hero.src = data.image;
    hero.alt = data.title;
    getElement("packageTitle").textContent = data.title;
    getElement("packageDuration").textContent = data.duration;
    getElement("packageHeroPrice").textContent = data.price;
    getElement("formPackageName").textContent = data.title;
    getElement("formPackagePrice").textContent = data.price;
    renderDescription(data);
    renderHighlights(data);
    renderItinerary(data);
    renderList("packageInclusions", data.inclusions, "check");
    renderList("packageExclusions", data.exclusions, "cross");
    getElement("directWhatsapp").href = `https://wa.me/${HONG_KONG_WHATSAPP}?text=${encodeURIComponent(`Hello My Travel Switch, I want details about ${data.title}. Price: ${data.price}.`)}`;
}

function setupEnquiryForm(data) {
    const form = getElement("packageEnquiryForm");
    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const value = id => getElement(id).value.trim();
        const message = `Hello My Travel Switch,\n\nI want to enquire about this Hong Kong Tour Package.\n\nPACKAGE DETAILS\nPackage Name: ${data.title}\nPackage Price: ${data.price}\nDuration: ${data.duration}\n\nTRAVELLER DETAILS\nName: ${value("customerName")}\nMobile: ${value("customerMobile")}\nEmail: ${value("customerEmail")}\nAdults: ${value("adultCount")}\nChildren: ${value("childCount")}\nTravel Date: ${value("travelDate")}\n\nPlease share package availability and further details.\n\nThank you.`;
        window.open(`https://wa.me/${HONG_KONG_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
    getElement("travelDate").min = new Date().toISOString().split("T")[0];
}

const packageId = new URLSearchParams(window.location.search).get("package");
const selectedPackage = hongKongPackages[packageId];
if (selectedPackage) {
    loadPackage(selectedPackage);
    setupEnquiryForm(selectedPackage);
} else {
    const main = document.querySelector("main");
    if (!main) throw new Error("Package details main element not found.");
    main.innerHTML = '<section class="bg-white border border-slate-200 rounded-2xl text-center px-5 py-16 max-w-2xl mx-auto"><h1 class="text-2xl font-bold text-slate-900">Package Not Found</h1><p class="text-sm text-slate-500 mt-3">The selected package is unavailable.</p><a href="/tours-packages/hong-kong-tour-package.html" class="inline-flex mt-6 bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-lg">View All Packages</a></section>';
}
