// Maison Décembre — draft interactions (no payment, no data collection yet).
(function () {
  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Countdown to December 1, 2027
  var cd = document.getElementById("countdown");
  if (cd) {
    var target = new Date(cd.dataset.target).getTime();
    var fields = {
      d: cd.querySelector('[data-cd="d"]'), h: cd.querySelector('[data-cd="h"]'),
      m: cd.querySelector('[data-cd="m"]'), s: cd.querySelector('[data-cd="s"]')
    };
    var tick = function () {
      var diff = Math.max(0, target - Date.now());
      fields.d.textContent = Math.floor(diff / 864e5);
      fields.h.textContent = Math.floor(diff / 36e5) % 24;
      fields.m.textContent = Math.floor(diff / 6e4) % 60;
      fields.s.textContent = Math.floor(diff / 1e3) % 60;
    };
    tick();
    setInterval(tick, 1000);
  }

  // Advent doors teaser
  var doors = document.querySelectorAll(".door");
  var msg = document.getElementById("door-message");
  if (doors.length && msg) {
    var messages = [];
    try { messages = JSON.parse(msg.dataset.messages || "[]"); } catch (e) { messages = []; }
    doors.forEach(function (door) {
      door.addEventListener("click", function () {
        door.classList.add("open");
        if (messages.length) {
          msg.textContent = messages[(parseInt(door.dataset.door, 10) - 1) % messages.length];
        }
      });
    });
  }

  // Draft forms: acknowledge locally only. Wire to Stripe / a form backend before launch.
  document.querySelectorAll("form.form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var thanks = form.querySelector(".form-thanks");
      if (thanks) thanks.textContent = form.dataset.thanks || "";
      form.reset();
    });
  });
})();
