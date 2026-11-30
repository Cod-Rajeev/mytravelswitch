"use strict";

function mountFloatingWhatsApp() {
  let whatsappContainer = document.getElementById("floting-whatsapp");
  if (!whatsappContainer) {
    whatsappContainer = document.createElement("div");
    whatsappContainer.id = "floting-whatsapp";
    document.body.appendChild(whatsappContainer);
  }

  whatsappContainer.innerHTML = `
        <a
            href="https://wa.me/918048094245?text=Hello%20MyTravelSwitch%2C%20I%20am%20interested%20in%20your%20travel%20services.%20I%20would%20like%20to%20know%20more%20about%20tour%20packages%2C%20hotel%20bookings%2C%20holiday%20destinations%2C%20and%20travel%20deals.%20Please%20share%20the%20details."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire with My Travel Switch on WhatsApp"
            class="fixed bottom-4 md:bottom-10 right-6 md:right-10 z-[9999] group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_25px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5d] hover:shadow-[0_8px_35px_rgba(37,211,102,0.65)] animate-[float_3s_ease-in-out_infinite]"
        >
            <span class="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30"></span>

            <i class="fa-brands fa-whatsapp relative z-10 text-3xl"></i>
        </a>
    `;

  if (!document.getElementById("whatsapp-float-style")) {
    const style = document.createElement("style");
    style.id = "whatsapp-float-style";
    style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-7px);
                }
            }
        `;
    document.head.appendChild(style);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountFloatingWhatsApp, { once: true });
} else {
  mountFloatingWhatsApp();
}
