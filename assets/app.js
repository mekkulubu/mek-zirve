(function () {
  "use strict";

  var cfg = window.ZIRVE_CONFIG || {};
  var V = window.ZirveValidation;
  var ENDPOINT_PREFIX = "https://script.google.com/macros/s/";

  // ---------- Config'ten içerik ----------
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text; // textContent: HTML enjeksiyonunu önler
    return node;
  }

  function initials(name) {
    // "Dr.", "Ecz." gibi unvanlar baş harf olarak sayılmaz.
    var parts = String(name).replace(/[\[\]()\/]/g, " ").split(/\s+/).filter(function (w) {
      return w && !/\.$/.test(w);
    });
    if (parts.length === 0) return "?";
    var first = parts[0].charAt(0);
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
    return (first + last).toLocaleUpperCase("tr-TR");
  }

  function renderSpeakers() {
    var box = document.getElementById("speakers");
    var list = Array.isArray(cfg.speakers) ? cfg.speakers : [];
    if (!box) return;
    list.forEach(function (s, i) {
      var card = el("article", "card speaker");
      var avatar = el("span", "avatar " + (i % 3 === 1 ? "avatar--blue" : "avatar--gold"), initials(s.name));
      avatar.setAttribute("aria-hidden", "true");
      card.appendChild(avatar);
      card.appendChild(el("h3", null, s.name));
      if (s.title) card.appendChild(el("p", "speaker-title", s.title));
      card.appendChild(el("p", "session-no", (i + 1) + ". Oturum"));
      card.appendChild(el("p", null, s.topic));
      if (s.bio) {
        var details = el("details", "bio");
        details.appendChild(el("summary", null, "Özgeçmiş"));
        var entries = Array.isArray(s.bio) ? s.bio : [{ text: s.bio }];
        entries.forEach(function (b) {
          var p = el("p");
          if (b.name) p.appendChild(el("strong", null, b.name + ": "));
          p.appendChild(document.createTextNode(b.text));
          details.appendChild(p);
        });
        card.appendChild(details);
      }
      card.appendChild(el("span", "tag", "Oturum"));
      box.appendChild(card);
    });
    var count = document.getElementById("session-count");
    if (count) count.textContent = list.length + " OTURUM";
  }

  function renderSchedule(listId, items) {
    var ul = document.getElementById(listId);
    var speakers = Array.isArray(cfg.speakers) ? cfg.speakers : [];
    if (!ul || !Array.isArray(items)) return;
    items.forEach(function (item) {
      var li = el("li");
      li.appendChild(el("time", null, item.time));
      var info = el("span", "slot");
      var sp = item.session ? speakers[item.session - 1] : null;
      if (sp) {
        info.appendChild(el("strong", null, sp.topic));
        info.appendChild(el("small", null, item.session + ". Oturum · " + sp.name));
      } else {
        info.appendChild(el("strong", null, item.label || ""));
      }
      li.appendChild(info);
      ul.appendChild(li);
    });
  }

  function renderProgram() {
    var p = cfg.program || {};
    renderSchedule("schedule-morning", p.morning);
    renderSchedule("schedule-afternoon", p.afternoon);
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Istanbul"
    }).format(date);
  }

  function renderEventInfo() {
    var start = new Date(cfg.eventStart);
    var dateText = cfg.dateText || (isNaN(start) ? "" : formatDate(start));
    document.querySelectorAll('[data-bind="date"]').forEach(function (n) { if (dateText) n.textContent = dateText; });
    document.querySelectorAll('[data-bind="venue"]').forEach(function (n) { if (cfg.venue) n.textContent = cfg.venue; });
  }

  // ---------- Geri sayım ----------
  function startCountdown() {
    var target = new Date(cfg.eventStart).getTime();
    var ids = { d: "cd-days", h: "cd-hours", m: "cd-mins", s: "cd-secs" };
    if (isNaN(target)) return;
    function pad(n) { return String(n).padStart(2, "0"); }
    function tick() {
      var diff = Math.max(0, target - Date.now());
      var s = Math.floor(diff / 1000);
      document.getElementById(ids.d).textContent = pad(Math.floor(s / 86400));
      document.getElementById(ids.h).textContent = pad(Math.floor((s % 86400) / 3600));
      document.getElementById(ids.m).textContent = pad(Math.floor((s % 3600) / 60));
      document.getElementById(ids.s).textContent = pad(s % 60);
      if (diff === 0) clearInterval(timer);
    }
    var timer = setInterval(tick, 1000);
    tick();
  }

  // ---------- Kayıt formu ----------
  var form = document.getElementById("register-form");
  var statusEl = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");
  var FIELDS = ["name", "university", "department", "classLevel", "phone", "email", "consent"];
  var ID_OF = { name: "f-name", university: "f-university", department: "f-department", classLevel: "f-class", phone: "f-phone", email: "f-email", consent: "f-consent" };

  function setStatus(message, isError) {
    statusEl.textContent = message || "";
    statusEl.classList.toggle("is-error", !!isError);
  }

  function showErrors(errors) {
    FIELDS.forEach(function (key) {
      var msg = errors[key] || "";
      document.getElementById("e-" + key).textContent = msg;
      var wrap = document.getElementById(ID_OF[key]).closest(".field");
      if (wrap) wrap.classList.toggle("field--invalid", !!msg);
    });
  }

  function readForm() {
    return {
      name: form.elements.name.value,
      university: form.elements.university.value,
      department: form.elements.department.value,
      classLevel: form.elements.classLevel.value,
      phone: form.elements.phone.value,
      email: form.elements.email.value,
      consent: form.elements.consent.checked,
      website: form.elements.website.value // bot tuzağı
    };
  }

  function endpointOk() {
    return typeof cfg.endpoint === "string" && cfg.endpoint.indexOf(ENDPOINT_PREFIX) === 0;
  }

  var GENERIC_ERROR = "Kayıt şu anda tamamlanamadı. Lütfen biraz sonra tekrar dene.";
  var SERVER_MESSAGES = {
    duplicate: "Bu e-posta adresiyle zaten bir kayıt var.",
    full: "Üzgünüz, kontenjan doldu.",
    rate_limited: "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar dene."
  };

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("");
    var raw = readForm();
    var result = V.validateRegistration(raw);
    showErrors(result.errors);
    if (!result.ok) {
      var firstBad = FIELDS.filter(function (k) { return result.errors[k]; })[0];
      document.getElementById(ID_OF[firstBad]).focus();
      return;
    }
    if (!endpointOk()) { // güvenli varsayılan: yapılandırma yoksa gönderme
      setStatus("Kayıt sistemi henüz yapılandırılmadı.", true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Kaydediliyor...";
    try {
      var payload = Object.assign({}, result.value, { website: raw.website });
      var outcome = await submit(payload);
      var data = outcome.data;
      if (outcome.ok) {
        form.hidden = true;
        document.getElementById("success").hidden = false;
        return;
      }
      if (data && data.code === "invalid" && data.fields) showErrors(data.fields);
      setStatus(SERVER_MESSAGES[data && data.code] || GENERIC_ERROR, true);
    } catch (_) {
      setStatus(GENERIC_ERROR, true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Kayıt Ol";
    }
  }

  // Tek bir istek; 25 saniyede cevap gelmezse iptal edilir (submit.js bunu yeniden dener).
  async function postOnce(payload) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 25000);
    try {
      var res = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // CORS ön kontrolünü (preflight) önler
        body: JSON.stringify(payload),
        redirect: "follow",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: ctrl.signal
      });
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  var submit = window.ZirveSubmit.createSubmitter({
    post: postOnce,
    sleep: function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); },
    onRetry: function () { setStatus("Yoğunluk var, kaydın işleniyor… Lütfen sayfayı kapatma.", false); }
  });

  renderEventInfo();
  renderSpeakers();
  renderProgram();
  startCountdown();
  if (form) form.addEventListener("submit", onSubmit);
})();
