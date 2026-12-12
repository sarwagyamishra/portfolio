/* ==========================================================
   SARWAGYA MISHRA, PORTFOLIO
   1. Mobile menu (open / close)
   2. Highlight the nav link of the section you're reading
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1. MOBILE MENU ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  }

  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });

  // Close the menu after choosing a link
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") setMenu(false);
  });

  // Close with the Escape key and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });


  /* ---------- 2. ACTIVE NAV LINK ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function markActive(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) markActive(entry.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    sections.forEach(function (section) { observer.observe(section); });
  }
})();
