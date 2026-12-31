/* Русский Добровольческий Корпус — rusvolcorps.fun
   Мобильное меню. Внешних запросов нет. */
(function () {
  "use strict";

  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (!burger || !nav) return;

  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-controls", "nav");

  burger.addEventListener("click", function () {
    var open = document.body.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) {
      document.body.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("open")) {
      document.body.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });
})();
