/* Language toggle (English | Hindi) and English/Hindi format tabs. */
(function () {
  "use strict";
  var d = document, r = d.documentElement, KEY = "aai-lang";
  function all(s, el) { return Array.prototype.slice.call((el || d).querySelectorAll(s)); }

  function pick(box, which, byUser) {
    if (byUser) box.setAttribute("data-picked", "1");
    all('[role="tab"]', box).forEach(function (t) {
      var on = t.getAttribute("data-tab") === which;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    all(".fmt-tabs__panel", box).forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== which; });
  }

  function setLang(lang, save) {
    var hi = lang === "hi";
    r.classList.toggle("lang-hi", hi);
    r.setAttribute("lang", hi ? "hi" : "en");
    all(".x-lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    if (save) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    all(".fmt-tabs").forEach(function (box) { if (!box.hasAttribute("data-picked")) pick(box, hi ? "hi" : "en"); });
  }

  function init() {
    r.classList.add("i18n");
    all(".x-lang button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
    });
    all(".fmt-tabs").forEach(function (box) {
      var tabs = all('[role="tab"]', box);
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { pick(box, t.getAttribute("data-tab"), true); });
        t.addEventListener("keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
          pick(box, n.getAttribute("data-tab"), true); n.focus(); e.preventDefault();
        });
      });
    });
    var saved = "en";
    try { saved = localStorage.getItem(KEY) === "hi" ? "hi" : "en"; } catch (e) {}
    setLang(saved, false);
    var h = location.hash.slice(1);
    all(".fmt-tabs").forEach(function (box) {
      var panel = h && box.querySelector('.fmt-tabs__panel[id="' + h + '"]');
      if (panel) pick(box, panel.getAttribute("data-panel"), true);
    });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
