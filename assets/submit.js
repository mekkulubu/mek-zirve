/* Kayıt gönderimi: yoğunlukta geçici hatalarda kendiliğinden birkaç kez tekrar dener.
   Tarayıcıda ve Node testlerinde aynı dosya kullanılır; ağ işlemleri dışarıdan verilir (test edilebilirlik için). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) { module.exports = factory(); }
  else { root.ZirveSubmit = factory(); }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Geçici sayılan sunucu cevapları: yeniden denenir. Diğerleri (invalid, full ...) kullanıcıya olduğu gibi gösterilir.
  var RETRYABLE = { busy: true, error: true, rate_limited: true };

  /**
   * @param {Object} o
   * @param {function(Object): Promise<Object>} o.post   Sunucuya tek istek atar, JSON döndürür (hata olursa fırlatır).
   * @param {function(number): Promise<void>} o.sleep    Bekleme.
   * @param {function(number): void} [o.onRetry]         Yeniden denemeden önce çağrılır (arayüz mesajı için).
   * @param {number} [o.maxAttempts=4]
   * @param {number[]} [o.backoffMs]                     Denemeler arası bekleme (ms).
   * @param {function(): number} [o.random]              0..1 (jitter için).
   * @returns {function(Object): Promise<{ok: boolean, data: (Object|null)}>}
   */
  function createSubmitter(o) {
    var maxAttempts = o.maxAttempts || 4;
    var backoff = o.backoffMs || [1500, 3000, 5000];
    var random = o.random || Math.random;

    return async function submit(payload) {
      var last = null;
      for (var attempt = 1; attempt <= maxAttempts; attempt++) {
        var data = null;
        try { data = await o.post(payload); } catch (_) { data = null; } // ağ hatası / zaman aşımı: geçici say

        if (data && data.ok === true) return { ok: true, data: data };

        if (data && data.code === "duplicate") {
          // İlk denemede duplicate: gerçekten daha önce kayıtlı. Yeniden denemede duplicate: önceki deneme
          // yanıtı bize ulaşmadan başarıyla işlenmiş olabilir; kullanıcıya hata göstermeyiz.
          return attempt > 1 ? { ok: true, data: data } : { ok: false, data: data };
        }

        if (data && !RETRYABLE[data.code]) return { ok: false, data: data };

        last = data;
        if (attempt < maxAttempts) {
          var wait = backoff[Math.min(attempt - 1, backoff.length - 1)] + Math.floor(random() * 1000);
          if (o.onRetry) o.onRetry(attempt);
          await o.sleep(wait);
        }
      }
      return { ok: false, data: last };
    };
  }

  return { createSubmitter: createSubmitter, RETRYABLE: RETRYABLE };
});
