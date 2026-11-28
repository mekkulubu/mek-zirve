/* Kayıt formu doğrulaması. Tarayıcıda ve Node testlerinde aynı dosya kullanılır.
   Bu kontroller yalnızca kullanıcı deneyimi içindir; asıl doğrulama apps-script/Code.gs içinde sunucuda yapılır. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) { module.exports = factory(); }
  else { root.ZirveValidation = factory(); }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var CLASS_OPTIONS = ["Hazırlık", "1. Sınıf", "2. Sınıf", "3. Sınıf", "4. Sınıf", "5. Sınıf", "Mezun", "Diğer"];
  var NAME_RE = /^[\p{L}][\p{L} .'’-]{1,79}$/u;
  var ORG_RE = /^[\p{L}\p{N}][\p{L}\p{N} .,'’&()\/-]{1,99}$/u;
  var EMAIL_RE = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  function clean(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  // 0555 123 45 67, +90 555 123 45 67, 5551234567 -> "05551234567"; geçersizse null
  function normalizePhone(value) {
    var digits = String(value == null ? "" : value).replace(/[\s()\-]/g, "");
    if (digits.indexOf("+90") === 0) digits = "0" + digits.slice(3);
    else if (digits.indexOf("90") === 0 && digits.length === 12) digits = "0" + digits.slice(2);
    else if (digits.length === 10) digits = "0" + digits;
    return /^05\d{9}$/.test(digits) ? digits : null;
  }

  function validateRegistration(input) {
    var d = input || {};
    var errors = {};
    var out = {
      name: clean(d.name),
      university: clean(d.university),
      department: clean(d.department),
      classLevel: clean(d.classLevel),
      phone: normalizePhone(d.phone),
      email: clean(d.email).toLowerCase(),
      consent: d.consent === true
    };

    if (!NAME_RE.test(out.name)) errors.name = "Lütfen adınızı ve soyadınızı girin.";
    if (!ORG_RE.test(out.university)) errors.university = "Lütfen üniversitenizi girin.";
    if (!ORG_RE.test(out.department)) errors.department = "Lütfen bölümünüzü girin.";
    if (CLASS_OPTIONS.indexOf(out.classLevel) === -1) errors.classLevel = "Lütfen sınıfınızı seçin.";
    if (out.phone === null) errors.phone = "Geçerli bir telefon numarası girin (05XX XXX XX XX).";
    if (out.email.length > 254 || !EMAIL_RE.test(out.email)) errors.email = "Geçerli bir e-posta adresi girin.";
    if (!out.consent) errors.consent = "Devam etmek için onay vermeniz gerekiyor.";

    return { ok: Object.keys(errors).length === 0, errors: errors, value: out };
  }

  return { CLASS_OPTIONS: CLASS_OPTIONS, validateRegistration: validateRegistration, normalizePhone: normalizePhone };
});
