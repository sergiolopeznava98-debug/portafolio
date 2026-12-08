(function () {
  "use strict";

  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      siteNav.classList.toggle("is-open", !expanded);
    });

    Array.prototype.slice.call(siteNav.querySelectorAll("a")).forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  Array.prototype.slice.call(document.querySelectorAll("[data-print]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  Array.prototype.slice.call(document.querySelectorAll("[data-copy-url]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetUrl = window.location.href;
      var label = btn.querySelector("[data-copy-label]") || btn;
      var originalText = label.textContent;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(targetUrl).then(function () {
          label.textContent = "Enlace copiado";
          window.setTimeout(function () {
            label.textContent = originalText;
          }, 2200);
        }).catch(function () {
          window.prompt("Copia este enlace:", targetUrl);
        });
      } else {
        window.prompt("Copia este enlace:", targetUrl);
      }
    });
  });
})();
