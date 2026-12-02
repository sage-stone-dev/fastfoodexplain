// FastFoodExplain — minimal progressive-enhancement script.
// All content is fully visible and usable without JavaScript.
// This file only adds: mobile menu toggle and a back-to-top button.
(function () {
  "use strict";

  // Mobile navigation: reveal the toggle button and collapse the panel.
  var toggle = document.getElementById("nav-toggle");
  var panel = document.getElementById("mobile-nav");
  if (toggle && panel) {
    toggle.hidden = false;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      var willOpen = panel.hidden;
      panel.hidden = !willOpen;
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Back to top: show after scrolling, smooth-scroll on click.
  var toTop = document.getElementById("back-to-top");
  if (toTop) {
    var onScroll = function () {
      toTop.hidden = window.scrollY <= 600;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
