/* NB Belleza · estética y cursos
   ─────────────────────────────────────────────────────────────
   DATOS FÁCILES DE CAMBIAR: todo lo que cambia seguido está acá. */
var NB = {
  whatsapp: "5491127962010",
  reservaOnline: "https://nbbelleza.agendameturnos.com",        // Agendame
  // 0 domingo … 6 sábado · [abre, cierra] en horas
  horarios: { 0: null, 1: [9, 16], 2: [9, 19], 3: [9, 16], 4: [9, 19], 5: [9, 19], 6: [9, 19] },
  destacados: [
    { img: "img/gabinete.webp", w: 288, h: 512, alt: "Camilla del gabinete de NB Belleza",
      titulo: "Plasma rico en plaquetas",
      texto: "Con tus propias plaquetas estimulamos el colágeno de rostro, cuello y escote. En versión capilar, ayuda a frenar la caída del cabello.",
      precio: "Facial $60.000 · Capilar $50.000",
      wa: "Hola NB, quiero consultar por el plasma rico en plaquetas" },
    { img: "img/liposonix.webp", w: 394, h: 655, alt: "Equipo Liposonix 18D",
      titulo: "Liposonix 18D",
      texto: "Trabaja sobre la grasa localizada y reduce centímetros en una sola sesión, sin cirugía ni tiempo de recuperación. La evaluación es sin cargo.",
      precio: "Desde $50.000",
      wa: "Hola NB, quiero consultar por Liposonix 18D" },
    { img: "img/laser-onicomicosis.webp", w: 736, h: 825, alt: "Tratamiento láser para onicomicosis",
      titulo: "Láser para onicomicosis",
      texto: "Tratamiento láser para los hongos en las uñas de los pies, hecho por una podóloga con título. Es de lo más buscado en Google.",
      precio: "Consultá el valor por WhatsApp",
      wa: "Hola NB, quiero consultar por el tratamiento láser para onicomicosis" }
  ]
};

(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var waLink = function (t) { return "https://wa.me/" + NB.whatsapp + (t ? "?text=" + encodeURIComponent(t) : ""); };

  /* Links ---------------------------------------------------------- */
  function wireWa(a) { a.href = waLink(a.getAttribute("data-wa")); a.target = "_blank"; a.rel = "noopener"; }
  $$("[data-wa]").forEach(wireWa);
  $$("[data-book-online]").forEach(function (a) { a.href = NB.reservaOnline; a.target = "_blank"; a.rel = "noopener"; });
  var y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear();

  /* Barra -------------------------------------------------------- */
  var bar = $(".bar");
  var wa = $(".wa");
  var hero = $(".hero");
  function onScroll() {
    var s = window.scrollY;
    bar.classList.toggle("is-scrolled", s > 8);
    var form = document.querySelector("[data-ask]"), r = form ? form.getBoundingClientRect() : null;
    var formOnScreen = r && r.top < window.innerHeight * 0.85 && r.bottom > 80;
    wa.classList.toggle("is-in", s > hero.offsetHeight * 0.55 && !formOnScreen);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // saludo del botón de WhatsApp: se abre una vez y se cierra solo
  var hello = false;
  window.addEventListener("scroll", function () {
    if (hello || !wa.classList.contains("is-in")) return;
    hello = true; wa.classList.add("is-hello");
    setTimeout(function () { wa.classList.remove("is-hello"); }, 3200);
  }, { passive: true });

  // sección actual en la barra
  if ("IntersectionObserver" in window) {
    var links = $$(".bar__links a");
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.setAttribute("aria-current", l.getAttribute("href") === "#" + e.target.id ? "true" : "false"); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["tratamientos", "nosotros", "cursos", "contacto"].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ¿Abierto ahora? (hora de Buenos Aires) --------------------------- */
  function nowBA() {
    try {
      var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Argentina/Buenos_Aires", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
      return { day: d, h: parseInt(o.hour, 10) + parseInt(o.minute, 10) / 60 };
    } catch (e) { var n = new Date(); return { day: n.getDay(), h: n.getHours() + n.getMinutes() / 60 }; }
  }
  var DAYS = ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"];
  function status() {
    var t = nowBA(), today = NB.horarios[t.day];
    if (today && t.h >= today[0] && t.h < today[1]) return { open: true, text: "Abierto ahora, hasta las " + today[1] + " h" };
    if (today && t.h < today[0]) return { open: false, text: "Cerrado ahora. Abrimos hoy a las " + today[0] + " h" };
    for (var i = 1; i <= 7; i++) {
      var d = (t.day + i) % 7, hs = NB.horarios[d];
      if (hs) return { open: false, text: "Cerrado ahora. Abrimos " + (i === 1 ? "mañana" : DAYS[d]) + " a las " + hs[0] + " h" };
    }
    return { open: false, text: "Escribinos por WhatsApp" };
  }
  function paintStatus() {
    var s = status();
    $$("[data-status]").forEach(function (el) { el.setAttribute("data-open", s.open); $("[data-status-text]", el).textContent = s.text; });
    var d = nowBA().day;
    $$("[data-hours] tr").forEach(function (tr) { tr.classList.toggle("is-today", +tr.getAttribute("data-day") === d); });
  }
  paintStatus(); setInterval(paintStatus, 60000);

  /* Pestañas de tratamientos ------------------------------------------ */
  var tabs = $$('.tabs [role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab, panel = document.getElementById(t.getAttribute("aria-controls"));
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      if (on && !reduce) {
        panel.classList.remove("is-entering"); void panel.offsetWidth; panel.classList.add("is-entering");
        $$(".items li", panel).forEach(function (li, i) { li.style.animationDelay = (i * 45) + "ms"; });
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      selectTab(t);
      var top = $(".tabs").getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) $("#tratamientos").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === "Home") n = tabs[0];
      if (k === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });
  if (tabs.length) selectTab(tabs[0]);

  /* Destacados ------------------------------------------------- */
  var sTabs = $$("[data-show]"), sImg = $("[data-show-img]");
  function showItem(i, focus) {
    var it = NB.destacados[i];
    sTabs.forEach(function (b, j) { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    $("[data-show-title]").textContent = it.titulo;
    $("[data-show-text]").textContent = it.texto;
    $("[data-show-price]").textContent = it.precio;
    var w = $("[data-show-wa]"); w.setAttribute("data-wa", it.wa); wireWa(w);
    sImg.classList.add("is-swapping");
    setTimeout(function () {
      sImg.src = it.img; sImg.width = it.w; sImg.height = it.h; sImg.alt = it.alt;
      sImg.classList.remove("is-swapping");
    }, reduce ? 0 : 260);
    if (focus) sTabs[i].focus();
  }
  sTabs.forEach(function (b, i) {
    b.addEventListener("click", function () { showItem(i); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); showItem((i + 1) % sTabs.length, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); showItem((i - 1 + sTabs.length) % sTabs.length, true); }
    });
  });

  /* Formulario "quiero que me contacten" -> WhatsApp ------------------ */
  var ask = $("[data-ask]");
  if (ask) {
    var nameIn = $("[data-ask-name]", ask), note = $("[data-ask-note]", ask);
    var preview = $("[data-ask-preview]", ask), err = $("[data-ask-error]", ask);
    var picked = function (n) { var r = $('input[name="' + n + '"]:checked', ask); return r ? r.value : ""; };
    var compose = function () {
      var name = nameIn.value.trim(), what = picked("que"), when = picked("cuando"), extra = note.value.trim();
      var t = "Hola NB" + (name ? ", soy " + name : "") + ". ";
      t += what ? "Quiero consultar por " + what : "Quería hacer una consulta";
      t += when ? ", me queda mejor " + when + "." : ".";
      if (extra) t += " " + extra;
      return t;
    };
    var pop = function () {
      if (reduce) return;
      preview.classList.toggle("is-pop", false); void preview.offsetWidth; preview.classList.toggle("is-pop", true);
      setTimeout(function () { preview.classList.toggle("is-pop", false); }, 250);
    };
    var paint = function () { preview.textContent = compose(); pop(); };
    ask.addEventListener("input", paint);
    ask.addEventListener("change", paint);
    ask.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!nameIn.value.trim()) {
        err.hidden = false; nameIn.setAttribute("aria-invalid", "true"); nameIn.focus(); return;
      }
      err.hidden = true; nameIn.removeAttribute("aria-invalid");
      window.open(waLink(compose()), "_blank", "noopener");
    });
    preview.textContent = compose();
  }

  /* Diagrama de turnos: muchos círculos que se ordenan ----------------- */
  var svg = $("[data-flow]");
  var dots = [];
  if (svg) {
    var NS = "http://www.w3.org/2000/svg", N = 132, seed = 7;
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = 0; i < N; i++) {
      var third = i % 3; // 0 suelto · 1 cinta · 2 en orden
      var x, y, r = 6 + rnd() * 2, fill;
      if (third === 0) { x = 30 + rnd() * 330; y = 25 + rnd() * 220; fill = rnd() > .5 ? "#E7D3CC" : "#D9B9B3"; }
      else if (third === 1) { var c = Math.floor(i / 3); x = 420 + (c % 22) * 16.5; y = 113 + (Math.floor(c / 22) % 3) * 22; fill = "#B9817F"; }
      else { var c2 = Math.floor(i / 3); x = 830 + (c2 % 11) * 32; y = 40 + Math.floor(c2 / 11) * 48; fill = "#93525B"; }
      var circ = document.createElementNS(NS, "circle");
      circ.setAttribute("cx", x); circ.setAttribute("cy", y); circ.setAttribute("r", r.toFixed(1)); circ.setAttribute("fill", fill);
      var dx = (600 - x) * .35, dy = (135 - y) * .5;
      circ.style.transformOrigin = x + "px " + y + "px";
      if (!reduce) circ.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(.3)";
      circ.style.transitionDelay = Math.round(rnd() * 500) + "ms";
      svg.appendChild(circ); dots.push(circ);
    }
  }
  function playFlow() { dots.forEach(function (c) { c.style.transform = "none"; }); }

  /* Entradas al hacer scroll ----------------------------------------- */
  // escalonado dentro de cada sección
  $$("section").forEach(function (sec) {
    $$(".reveal", sec).forEach(function (el, i) { el.style.setProperty("--d", Math.min(i, 6) * 80 + "ms"); });
  });
  var starters = [$(".hero__text"), $(".hero__disc"), $(".hero__photo")];
  function reveal(el) {
    el.classList.add("in");
    if (el.classList.contains("flow")) playFlow();
  }
  requestAnimationFrame(function () { setTimeout(function () { starters.forEach(function (el) { if (el) el.classList.add("in"); }); }, 60); });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(reveal);
  }
  // red de seguridad: si algo quedó oculto, se muestra
  setTimeout(function () { $$(".reveal:not(.in)").forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) reveal(el); }); }, 2500);
})();
