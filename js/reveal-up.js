/* =========================================================
   GLOBAL SCROLL REVEAL
   EVERY TIME ELEMENT ENTERS VIEWPORT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(
    ".reveal-up, .reveal-up-slow",
  );

  if (!revealElements.length) {
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        /* =========================================
                   ELEMENT SCREEN PAR AA GAYA
                ========================================= */

        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          /* =========================================
                   ELEMENT SCREEN SE BAHAR CHALA GAYA

                   Animation reset hoga.

                   Next time screen par aayega
                   to animation dobara chalega.
                ========================================= */
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      /*
       * 15% element viewport mein aate hi
       * animation trigger hogi.
       */
      threshold: 0.15,

      /*
       * Bottom se 40px ka buffer.
       */
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
});
