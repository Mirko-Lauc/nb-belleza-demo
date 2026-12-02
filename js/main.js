/* NB Belleza · estética y cursos
   ─────────────────────────────────────────────────────────────
   DATOS FÁCILES DE CAMBIAR: todo lo que cambia seguido está acá. */
var NB = {
  whatsapp: "5491127962010",
  reservaOnline: "https://nbbelleza.agendameturnos.com",        // Agendame
  // Los tratamientos de otros profesionales del equipo no van acá: llevan data-wa-item en el HTML y se piden por WhatsApp.
  // Tratamientos cargados en Agendame: nombre en la web -> id del servicio (abre la reserva con ese tratamiento elegido)
  servicios: {
    "Plasma rico en plaquetas": "0e1835c8-8cc2-484b-80ac-42e93b8f02f6",
    "Plasma rico en plaquetas capilar": "a5b25235-ab6e-47b6-be54-ce779782fd8e",
    "Tratamiento capilar con exosomas": "8cd14106-98fc-465a-bea4-4c19062cac80",
    "Limpieza facial profunda": "4de55eb6-6b28-4b49-bdd6-eb27e6c625b3",
    "Full face con dermaplaning": "41208f4d-8325-47cb-87ed-2a493c90dd4a",
    "Peeling químico o físico": "4b0af0a1-15b9-41a8-9a39-4e25c00e04ab",
    "Hollywood peel": "9024a1d9-875b-4186-b30c-306b08b9f642",
    "Radiofrecuencia tripolar": "abed0df4-2098-4aae-93e2-6a2bb2676c17",
    "Crioradiofrecuencia": "1b6cb9f8-b615-428d-bb1e-cf8a41323412",
    "Microneedling con Dermapen": "93bf689d-9de4-4ffe-b5dc-410bc93bf4a4",
    "Exosomas con PDRN": "36957be9-bfdf-4fc8-94ad-1a7d889e6fa9",
    "BB Glow": "45790ba0-d47a-4d96-98f7-7a8589995d15",
    "Hidralips": "26f66ae5-cf2b-49d1-8bdf-6c953a55520f",
    "BB Lips": "fa5fa175-23d9-4f29-8fd5-336eba6e36b3",
    "Hilos reabsorbibles de colágeno": "10ddedb6-b0f4-4f6d-9dd2-d7f5f1714269",
    "Lifting facial japonés": "1130a32d-53fa-47ce-9a7b-a55ab4e9f7ba",
    "Liposonix 18D": "1c668a75-1aca-4bf6-af52-2316b066b5ad",
    "HIMFU con crioradio": "fd19e6fa-c0b4-4be4-bd00-b1190e7d3204",
    "Crioradiofrecuencia corporal": "a988c8b9-1a93-4df8-8178-9b7d96d9a45c",
    "Plasma rico en plaquetas corporal": "79154a1a-6bba-4ed7-be68-6809dcabe54d",
    "Láser cuerpo completo": "015d512d-2059-4562-a682-d242b7851d1c",
    "Láser por zonas": "696fc4c9-1338-4fc0-9742-34091105f7d5",
    "Tradicional con cera": "115e5667-8b35-441b-af34-54a7f6d618a6",
    "Lifting de pestañas": "e94f5df1-db34-46fb-8f5d-c2b7fcb2d6d8",
    "Lifting + color de pestañas": "f22f3aee-0b7d-4856-b892-db20f31ab370",
    "Perfilado de cejas": "e368d0f2-5ec1-4bac-bf97-a523fe360c40",
    "Laminado de cejas": "cafedec3-6b2c-428a-b65a-958735420b6a",
    "Henna": "a74ab3ec-17ea-41e2-8043-c88b57164817",
    "Promo laminado, perfilado y henna": "f0408c5e-c1e7-4310-8226-24e0cf2fda8a",
    "Podología": "147b2272-1888-46b3-8cdc-dc3f1c0706a2",
    "Láser para onicomicosis": "86fe6087-7dc9-46e6-ac71-6ef0469a3202"
  },
  // Cuando exista el Perfil de Google, pegar acá el link "Pedir reseñas" (g.page/r/.../review)
  resenaGoogle: "https://www.google.com/maps/search/?api=1&query=NB+Belleza+San+Mart%C3%ADn",
  // 0 domingo … 6 sábado · [abre, cierra] en horas
  horarios: { 0: null, 1: [9, 16], 2: [9, 19], 3: [9, 16], 4: [9, 19], 5: [9, 19], 6: [9, 19] },
  // Días especiales (mes-día): [abre, cierra] o null si está cerrado. Pisan el horario de la semana.
  especiales: { "12-24": [9, 15], "12-25": null, "12-31": null, "01-01": null },
  destacados: [
    { img: "img/plasma-2.webp", w: 960, h: 1200, alt: "Plasma rico en plaquetas aplicado en el rostro",
      titulo: "Plasma rico en plaquetas",
      texto: "Con tus propias plaquetas estimulamos el colágeno de rostro, cuello y escote. En versión capilar, ayuda a frenar la caída del cabello.",
      precio: "Facial $60.000 · Capilar $50.000", servicio: "Plasma rico en plaquetas",
      wa: "Hola NB, quiero consultar por el plasma rico en plaquetas" },
    { img: "img/liposonix-masaje.webp", w: 960, h: 1200, alt: "Tratamiento corporal sobre camilla",
      titulo: "Liposonix 18D",
      texto: "Trabaja sobre la grasa localizada y reduce centímetros desde la primera sesión, sin cirugía ni tiempo de recuperación. La evaluación es sin cargo. Próxima jornada: sábado 12 de diciembre.",
      precio: "Desde $50.000", servicio: "Liposonix 18D",
      wa: "Hola NB, quiero consultar por Liposonix 18D" },
    { img: "img/podologia.webp", w: 960, h: 1200, alt: "Atención podológica del pie",
      titulo: "Láser para onicomicosis",
      texto: "Tratamiento láser para los hongos en las uñas de los pies, hecho por una podóloga con título.",
      precio: "$30.000", servicio: "Láser para onicomicosis",
      wa: "Hola NB, quiero consultar por el tratamiento láser para onicomicosis" },
    { img: "img/corporal.webp", w: 960, h: 1200, alt: "Tratamiento corporal en gabinete",
      titulo: "Crioradiofrecuencia corporal",
      texto: "Frío y calor que reactivan el colágeno: mejora la celulitis, la flacidez y la adiposidad localizada. Cada zona lleva unos 20 minutos. Próxima jornada: miércoles 9 de diciembre.",
      precio: "1 zona $18.000 · 2 zonas $35.000", servicio: "Crioradiofrecuencia corporal",
      wa: "Hola NB, quiero un turno para la jornada de crioradiofrecuencia corporal del miércoles 9/12" }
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
  var bookUrl = function (name) { var id = name && NB.servicios[name]; return NB.reservaOnline + (id ? "/?servicio=" + id : ""); };
  function wireBook(a) { a.href = bookUrl(a.getAttribute("data-book-online")); a.target = "_blank"; a.rel = "noopener"; }
  $$("[data-book-online]").forEach(wireBook);
  // cada tratamiento de la lista con su propio "Reservar"
  $$("#tratamientos .items li").forEach(function (li) {
    var name = $("b", li).textContent.trim();
    if (li.hasAttribute("data-wa-item")) {
      var pro = li.getAttribute("data-wa-item"), w = document.createElement("a");
      w.className = "items__book"; w.textContent = "Pedir turno por WhatsApp";
      w.setAttribute("data-wa", "Hola! Quiero un turno de " + name + (pro ? " con " + pro : "") + ".");
      w.setAttribute("aria-label", "Pedir turno de " + name + " por WhatsApp");
      wireWa(w); li.appendChild(w); return;
    }
    if (!NB.servicios[name]) return;
    var a = document.createElement("a");
    a.className = "items__book"; a.textContent = "Reservar"; a.setAttribute("data-book-online", name);
    a.setAttribute("aria-label", "Reservar " + name);
    wireBook(a); li.appendChild(a);
  });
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
  function nowBA(when) {
    var at = when || new Date();
    try {
      var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Argentina/Buenos_Aires", weekday: "short", month: "2-digit", day: "2-digit", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(at);
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
      return { day: d, key: o.month + "-" + o.day, h: parseInt(o.hour, 10) + parseInt(o.minute, 10) / 60 };
    } catch (e) { var n = at; return { day: n.getDay(), key: ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2), h: n.getHours() + n.getMinutes() / 60 }; }
  }
  function hoursOf(t) { return NB.especiales && NB.especiales.hasOwnProperty(t.key) ? NB.especiales[t.key] : NB.horarios[t.day]; }
  var DAYS = ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"];
  function status() {
    var t = nowBA(), today = hoursOf(t);
    if (today && t.h >= today[0] && t.h < today[1]) return { open: true, text: "Abierto ahora, hasta las " + today[1] + " h" };
    if (today && t.h < today[0]) return { open: false, text: "Cerrado ahora. Abrimos hoy a las " + today[0] + " h" };
    for (var i = 1; i <= 7; i++) {
      var nt = nowBA(new Date(Date.now() + i * 864e5)), d = nt.day, hs = hoursOf(nt);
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
    var bk = $("[data-show-book]"); bk.setAttribute("data-book-online", it.servicio); wireBook(bk);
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

  /* Reseña en Google ------------------------------------------------ */
  $$("[data-review]").forEach(function (a) { a.href = NB.resenaGoogle; a.target = "_blank"; a.rel = "noopener"; });
  var stars = $$("[data-stars] button");
  function fill(n) { stars.forEach(function (b, i) { b.classList.toggle("is-on", i < n); }); }
  stars.forEach(function (b, i) {
    b.addEventListener("mouseenter", function () { fill(i + 1); });
    b.addEventListener("focus", function () { fill(i + 1); });
    b.addEventListener("click", function () { fill(i + 1); window.open(NB.resenaGoogle, "_blank", "noopener"); });
  });
  var starBox = $("[data-stars]");
  if (starBox) starBox.addEventListener("mouseleave", function () { fill(0); });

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

  /* Entradas al hacer scroll ----------------------------------------- */
  // escalonado dentro de cada sección
  $$("section").forEach(function (sec) {
    $$(".reveal", sec).forEach(function (el, i) { el.style.setProperty("--d", Math.min(i, 6) * 80 + "ms"); });
  });
  var starters = [$(".hero__text"), $(".hero__photo")];
  function reveal(el) {
    el.classList.add("in");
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
