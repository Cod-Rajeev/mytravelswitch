"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // PREVENT DUPLICATE WIDGET
  if (document.getElementById("floatingCallWidget")) return;

  const widget = document.createElement("div");

  widget.id = "floatingCallWidget";
  widget.className = "fixed right-4 top-[18%] z-[9999] flex flex-col items-end";

  widget.innerHTML = `

        <!-- CALL PANEL -->
        <div
            id="floatingCallPanel"
            class="absolute right-14 md:right-16 top-0 md:top-16 invisible translate-y-3 opacity-0
                   w-[290px] sm:w-[320px] overflow-hidden rounded-2xl
                   border border-gray-200 bg-white shadow-2xl
                   transition-all duration-300"
        >

            <!-- HEADER -->
            <div class="bg-blue-700 px-5 py-4 text-white">

                <div class="flex items-center justify-between">

                    <div>
                        <h3 class="text-lg font-bold">
                            Contact Us
                        </h3>

                        <p class="mt-0.5 text-xs text-blue-100">
                            We're just a call away!
                        </p>
                    </div>

                    <button
                        id="closeFloatingCall"
                        type="button"
                        aria-label="Close call panel"
                        class="flex h-8 w-8 items-center justify-center
                               rounded-full bg-white/15 text-white
                               transition hover:bg-white/30 cursor-pointer"
                    >
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

            </div>


            <!-- CONTENT -->
            <div class="space-y-4 p-4">

                <!-- MOBILE NUMBERS -->
                <div>

                    <div class="mb-2 flex items-center gap-2">

                        <span class="flex h-8 w-8 items-center justify-center
                                     rounded-lg bg-blue-50 text-blue-700">
                            <i class="fa-solid fa-mobile-screen-button"></i>
                        </span>

                        <div>
                            <h4 class="text-sm font-bold text-gray-800">
                                Mobile Numbers
                            </h4>

                            <p class="text-[11px] text-gray-500">
                                Direct Mobile Support
                            </p>
                        </div>

                    </div>

                    <div class="space-y-2 pl-1">

                        <a
                            href="tel:+919811677746"
                            class="flex items-center justify-between rounded-lg
                                   border border-gray-200 px-3 py-2.5
                                   text-sm font-semibold text-gray-800
                                   transition hover:border-blue-500
                                   hover:bg-blue-50 hover:text-blue-700"
                        >
                            <span>+91 9811677746</span>
                            <i class="fa-solid fa-phone text-blue-600"></i>
                        </a>

                        <a
                            href="tel:+919999253136"
                            class="flex items-center justify-between rounded-lg
                                   border border-gray-200 px-3 py-2.5
                                   text-sm font-semibold text-gray-800
                                   transition hover:border-blue-500
                                   hover:bg-blue-50 hover:text-blue-700"
                        >
                            <span>+91 9999253136</span>
                            <i class="fa-solid fa-phone text-blue-600"></i>
                        </a>

                    </div>

                </div>


                <div class="h-px bg-gray-100"></div>


                <!-- LANDLINE NUMBERS -->
                <div>

                    <div class="mb-2 flex items-center gap-2">

                        <span class="flex h-8 w-8 items-center justify-center
                                     rounded-lg bg-amber-50 text-amber-600">
                            <span class="text-xl">&#9742;</span>
                        </span>

                        <div>
                            <h4 class="text-sm font-bold text-gray-800">
                                Landline Numbers
                            </h4>

                            <p class="text-[11px] text-gray-500">
                                100 Lines × 24 × 7 × 365
                            </p>
                        </div>

                    </div>

                    <div class="space-y-2 pl-1">

                        <a
                            href="tel:01141431212"
                            class="flex items-center justify-between rounded-lg
                                   border border-gray-200 px-3 py-2.5
                                   text-sm font-semibold text-gray-800
                                   transition hover:border-amber-400
                                   hover:bg-amber-50 hover:text-amber-700"
                        >
                            <span>011-41431212</span>
                            <span class="text-xl text-amber-600">&#9742;</span>
                        </a>

                        <a
                            href="tel:01140363066"
                            class="flex items-center justify-between rounded-lg
                                   border border-gray-200 px-3 py-2.5
                                   text-sm font-semibold text-gray-800
                                   transition hover:border-amber-400
                                   hover:bg-amber-50 hover:text-amber-700"
                        >
                            <span>011-40363066</span>
                            <span class="text-xl text-amber-600">&#9742;</span>
                        </a>

                    </div>

                </div>

            </div>


            <!-- FOOTER -->
            <div class="border-t border-gray-100 bg-gray-50 px-4 py-1">

                <p class="flex items-center justify-center gap-2
                          text-xs font-medium text-gray-600">

                    <span class="relative flex h-2 w-2">

                        <span class="absolute inline-flex h-full w-full
                                     animate-ping rounded-full bg-green-400 opacity-75">
                        </span>

                        <span class="relative inline-flex h-2 w-2
                                     rounded-full bg-green-500">
                        </span>

                    </span>

                    Available for your assistance

                </p>

            </div>

        </div>


  <!-- FLOATING CALL BUTTON -->
<button
    id="floatingCallToggle"
    type="button"
    aria-label="Open contact numbers"
    aria-expanded="false"
    class="group relative flex h-14 w-14
           flex-col items-center justify-center
           gap-0 rounded-full
           border border-blue-100
           bg-white shadow-md
           transition-all duration-300
           hover:shadow-lg
           cursor-pointer
           animate-[float_3s_ease-in-out_infinite]
           md:h-auto md:w-auto
           md:flex-row md:gap-2
           md:py-2 md:pl-3 md:pr-4"
>
    <!-- PHONE ICON -->
    <span class="flex h-6 w-6 items-center justify-center
                 text-blue-600
                 md:h-9 md:w-9">
        <i class="fa-solid fa-phone-volume text-[20px] md:text-2xl"></i>
    </span>

    <!-- TEXT -->
    <span class="flex flex-col items-center leading-none
                 md:items-start">
        <span class="text-[8px] font-extrabold
                     tracking-wide text-blue-600
                     md:text-xs">
            CALL US
        </span>

        <span class="hidden md:block mt-1 text-[10px]
                     font-medium text-gray-500">
            Talk to our team
        </span>
    </span>
</button>

    `;

  // APPEND WIDGET
  document.body.appendChild(widget);

  // ELEMENTS
  const toggle = document.getElementById("floatingCallToggle");
  const panel = document.getElementById("floatingCallPanel");
  const close = document.getElementById("closeFloatingCall");

  // STATES
  let isClickLocked = false;
  let isHoverOpen = false;

  const isDesktop = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // OPEN PANEL
  function openPanel() {
    panel.classList.remove("invisible", "opacity-0", "translate-y-3");

    panel.classList.add("visible", "opacity-100", "translate-y-0");

    toggle.setAttribute("aria-expanded", "true");
  }

  // CLOSE PANEL
  function closePanel() {
    isClickLocked = false;
    isHoverOpen = false;

    panel.classList.add("invisible", "opacity-0", "translate-y-3");

    panel.classList.remove("visible", "opacity-100", "translate-y-0");

    toggle.setAttribute("aria-expanded", "false");
  }

  // BUTTON CLICK
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();

    if (isClickLocked) {
      closePanel();
    } else {
      isClickLocked = true;
      isHoverOpen = false;

      openPanel();
    }
  });

  // CLOSE BUTTON
  close.addEventListener("click", (e) => {
    e.stopPropagation();

    closePanel();
  });

  // DESKTOP HOVER
  widget.addEventListener("mouseenter", () => {
    if (!isDesktop()) return;

    if (isClickLocked) return;

    isHoverOpen = true;

    openPanel();
  });

  widget.addEventListener("mouseleave", () => {
    if (!isDesktop()) return;

    if (isClickLocked) return;

    if (isHoverOpen) {
      closePanel();
    }
  });

  // OUTSIDE CLICK
  document.addEventListener("click", (e) => {
    if (!widget.contains(e.target)) {
      closePanel();
    }
  });

  // ESCAPE KEY
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePanel();
    }
  });
});
