"use strict";

const headerScriptUrl = document.currentScript?.src
  ? new URL(document.currentScript.src)
  : new URL("js/header.js", window.location.href);
const siteRoot = new URL("../", headerScriptUrl);

/* =========================================================
   LOAD COMMON HEADER
========================================================= */

async function loadHeader() {
  const container = document.getElementById("header");

  if (!container) return;

  try {
    const response = await fetch(new URL("header.html", siteRoot));

    if (!response.ok) {
      throw new Error(`Header request failed: ${response.status}`);
    }

    const headerMarkup = new DOMParser()
      .parseFromString(await response.text(), "text/html")
      .querySelector("#siteHeader");

    if (!headerMarkup) {
      throw new Error("Header markup is missing #siteHeader.");
    }

    container.replaceChildren(headerMarkup);

    headerMarkup.querySelectorAll("[href^='/'], [src^='/']").forEach((element) => {
      const attribute = element.hasAttribute("href") ? "href" : "src";
      element.setAttribute(
        attribute,
        new URL(element.getAttribute(attribute).slice(1), siteRoot).href,
      );
    });

    initializeHeader(container);
  } catch (error) {
    console.error("Header loading error:", error);
  }
}

/* =========================================================
   INITIALIZE HEADER
========================================================= */

function initializeHeader(container) {
  const header = container.querySelector("#siteHeader");
  const desktopTours = container.querySelector("#desktopTours");
  const desktopToursButton = container.querySelector("#desktopToursButton",);
  const desktopToursMenu = container.querySelector("#desktopToursMenu");
  const menuButton = container.querySelector("#mobileMenuButton");
  const mobileMenu = container.querySelector("#mobileMenu");
  const servicesButton = container.querySelector("#mobileToursButton");
  const servicesMenu = container.querySelector("#mobileServicesMenu");

  if (!header) return;

  const navigation = header.querySelector(".site-header__navigation");
  const mobileMenuElement = header.querySelector("#mobileMenu");
  const callButton = header.querySelectorAll("#headerCallButton a");
  let lightHeroBackground = false;

  function setHeaderAppearance(solid) {
    header.classList.toggle("site-header--solid", solid);
    header.style.backgroundColor = solid ? "#fff" : "transparent";
    header.style.backgroundImage = "none";
    header.style.backdropFilter = solid ? "blur(16px)" : "none";
    header.style.boxShadow = solid
      ? "0 10px 24px rgb(15 23 42 / 12%)"
      : "none";
    navigation.style.color =
      solid || lightHeroBackground ? "#374151" : "#fff";
    callButton.forEach((button) => {
      button.classList.toggle("text-blue-500", solid);
      button.classList.toggle("hover:text-blue-700", solid);
      button.classList.toggle("text-amber-500", !solid);
      button.classList.toggle("hover:text-amber-400", !solid);
      button.classList.toggle("border-blue-500", solid);
      button.classList.toggle("border-amber-500", !solid);
    });
    mobileMenuElement.style.backgroundColor = solid ? "#fff" : "";
    mobileMenuElement.style.color = solid ? "#374151" : "";
  }

  function prepareHeroOverlay() {
    const hero = document.querySelector("body > section, body > main > section");

    if (!hero) return null;

    const heroStyle = window.getComputedStyle(hero);
    const rgb = heroStyle.backgroundColor
      .match(/[\d.]+/g)
      ?.slice(0, 3)
      .map(Number);
    lightHeroBackground =
      rgb?.length === 3 &&
      (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 > 0.55;

    const heroImages = Array.from(hero.children).flatMap((child) => {
      if (child.tagName === "IMG") return [child];
      if (child.tagName === "PICTURE") {
        return Array.from(child.querySelectorAll("img"));
      }

      return [];
    });
    const flowingHeroImages = heroImages.filter(
      (image) =>
        image.getAttribute("src")?.trim() &&
        window.getComputedStyle(image).position === "static",
    );
    const hasFlowingHeroImage = flowingHeroImages.length > 0;
    const hasFixedHeroHeight = Array.from(hero.classList).some((className) =>
      /(?:^|:)h-\[/.test(className),
    );
    const fullHeroContent = Array.from(
      hero.querySelectorAll(".absolute.inset-0"),
    ).filter((element) => element.textContent.trim());

    return () => {
      const headerHeight = navigation.offsetHeight;
      const previousPaddingTop = hero.style.paddingTop;
      const previousHeight = hero.style.height;
      hero.style.removeProperty("padding-top");
      if (hasFlowingHeroImage || hasFixedHeroHeight) {
        hero.style.removeProperty("height");
      }

      const basePaddingTop =
        Number.parseFloat(window.getComputedStyle(hero).paddingTop) || 0;
      const baseHeight = hero.getBoundingClientRect().height;
      hero.style.paddingTop = previousPaddingTop;
      hero.style.paddingTop = `${basePaddingTop + headerHeight}px`;

      if (
        (hasFlowingHeroImage || hasFixedHeroHeight) &&
        Number.isFinite(baseHeight)
      ) {
        hero.style.height = `${
          baseHeight + (hasFlowingHeroImage ? 0 : headerHeight)
        }px`;
      } else {
        hero.style.height = previousHeight;
      }

      flowingHeroImages.forEach((image) => {
        image.style.translate = `0 -${headerHeight}px`;
      });

      fullHeroContent.forEach((element) => {
        element.style.top = `${headerHeight}px`;
      });
    };
  }

  header.style.transition =
    "background-color 300ms ease, box-shadow 300ms ease, transform 500ms ease-out";

  const updateHeroOffset = prepareHeroOverlay();
  container.style.height = "0px";
  updateHeroOffset?.();
  setHeaderAppearance(window.scrollY > 10);

  /* =========================================================
   ACTIVE NAVIGATION LINK
========================================================= */

  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

  const activeClasses = ["bg-blue-600/10", "text-blue-400"];

  header.querySelectorAll("nav a[href]").forEach((link) => {
    const linkPath = new URL(link.href).pathname.replace(/\/$/, "") || "/";

    if (linkPath === currentPath) {
      link.classList.add(...activeClasses);

      link.setAttribute("aria-current", "page");
    }
  });

  function updateHeroLayout() {
    container.style.height = "0px";
    updateHeroOffset?.();
  }

  updateHeroLayout();

  window.addEventListener("resize", updateHeroLayout, {
    passive: true,
  });

  if ("ResizeObserver" in window) {
    const headerObserver = new ResizeObserver(updateHeroLayout);
    headerObserver.observe(header);
  }

  let desktopServicesPinned = false;

  function setdesktopToursMenu(open) {
    if (!desktopToursButton || !desktopToursMenu) return;

    desktopToursButton.setAttribute("aria-expanded", String(open));
    desktopToursMenu.setAttribute("aria-hidden", String(!open));
    desktopToursMenu.inert = !open;
    desktopToursMenu.classList.toggle("invisible", !open);
    desktopToursMenu.classList.toggle("visible", open);
    desktopToursMenu.classList.toggle("translate-y-2", !open);
    desktopToursMenu.classList.toggle("translate-y-0", open);
    desktopToursMenu.classList.toggle("opacity-0", !open);
    desktopToursMenu.classList.toggle("opacity-100", open);
    desktopToursButton
      .querySelector(".services-chevron")
      ?.classList.toggle("rotate-[225deg]", open);
  }

  desktopTours?.addEventListener("pointerenter", () => {
    setdesktopToursMenu(true);
  });

  desktopTours?.addEventListener("pointerleave", () => {
    if (!desktopServicesPinned) {
      setdesktopToursMenu(false);
    }
  });

  desktopTours?.addEventListener("focusin", () => {
    setdesktopToursMenu(true);
  });

  desktopTours?.addEventListener("focusout", (event) => {
    if (
      !desktopServicesPinned &&
      !desktopTours.contains(event.relatedTarget)
    ) {
      setdesktopToursMenu(false);
    }
  });

  desktopToursButton?.addEventListener("click", () => {
    desktopServicesPinned = !desktopServicesPinned;
    setdesktopToursMenu(desktopServicesPinned);
  });

  desktopToursMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      desktopServicesPinned = false;
      setdesktopToursMenu(false);
    });
  });

  /* MOBILE SERVICES SUBMENU */
  function setServicesMenu(open) {
    if (!servicesButton || !servicesMenu) return;

    servicesButton.setAttribute("aria-expanded", String(open));
    servicesMenu.setAttribute("aria-hidden", String(!open));
    servicesMenu.inert = !open;

    servicesMenu.classList.toggle("grid-rows-[0fr]", !open);
    servicesMenu.classList.toggle("grid-rows-[1fr]", open);
    servicesMenu.classList.toggle("opacity-0", !open);
    servicesMenu.classList.toggle("opacity-100", open);
    servicesButton
      .querySelector(".services-chevron")
      ?.classList.toggle("rotate-[225deg]", open);

    updateHeroLayout();
  }

  /* MOBILE NAVIGATION */
  function setMobileMenu(open) {
    if (!menuButton || !mobileMenu) return;

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );

    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.inert = !open;

    mobileMenu.classList.toggle("max-h-0", !open);
    mobileMenu.classList.toggle("max-h-[calc(100dvh-68px)]", open);
    mobileMenu.classList.toggle("opacity-0", !open);
    mobileMenu.classList.toggle("opacity-100", open);
    menuButton.querySelectorAll(".menu-bar").forEach((bar, index) => {
      bar.classList.toggle("translate-y-[7px]", open && index === 0);
      bar.classList.toggle("rotate-45", open && index === 0);
      bar.classList.toggle("opacity-0", open && index === 1);
      bar.classList.toggle("-translate-y-[7px]", open && index === 2);
      bar.classList.toggle("-rotate-45", open && index === 2);
    });

    if (!open) {
      setServicesMenu(false);
    }

    setHeaderAppearance(open || window.scrollY > 10);
    updateHeroLayout();
  }

  /* Hamburger button */
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  /* Services arrow button */
  servicesButton?.addEventListener("click", () => {
    const isOpen = servicesButton.getAttribute("aria-expanded") === "true";

    setServicesMenu(!isOpen);
  });

  /* Close menu after clicking any mobile navigation link. */
  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMobileMenu(false);
    });
  });

  /* Close mobile menu when clicking outside the header. */
  document.addEventListener("click", (event) => {
    if (
      menuButton &&
      mobileMenu &&
      !container.contains(event.target) &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMobileMenu(false);
    }

    if (desktopTours && !desktopTours.contains(event.target)) {
      desktopServicesPinned = false;
      setdesktopToursMenu(false);
    }
  });

  /* Close with Escape key. */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMobileMenu(false);
      desktopServicesPinned = false;
      setdesktopToursMenu(false);
    }
  });

  /* Reset mobile navigation on desktop breakpoint. */
  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth >= 1024) {
        setMobileMenu(false);
      } else {
        desktopServicesPinned = false;
        setdesktopToursMenu(false);
      }
    },
    { passive: true },
  );

  /* HEADER HIDE / SHOW ON SCROLL */
  let lastScrollPosition = window.scrollY;
  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollPosition = window.scrollY;
        const mobileMenuOpen =
          menuButton?.getAttribute("aria-expanded") === "true";

        setHeaderAppearance(currentScrollPosition > 10 || mobileMenuOpen);

        if (mobileMenuOpen || currentScrollPosition <= 10) {
          header.classList.remove("-translate-y-full");
        } else if (currentScrollPosition > lastScrollPosition + 5) {
          header.classList.add("-translate-y-full");
        } else if (currentScrollPosition < lastScrollPosition - 5) {
          header.classList.remove("-translate-y-full");
        }

        lastScrollPosition = currentScrollPosition;
        ticking = false;
      });
    },
    { passive: true },
  );
}

/* =========================================================
   START
========================================================= */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadHeader, {
    once: true,
  });
} else {
  loadHeader();
}
