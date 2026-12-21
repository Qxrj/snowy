/* Tab cloak: changes the browser tab's name and icon. Loaded on every page. */
(function () {
  var KEY = "snowy-cloak";

  var DEFAULT_ICON = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" rx="14" fill="#1f4468"/>' +
    '<text x="32" y="46" font-size="40" text-anchor="middle">\u2744\uFE0F</text></svg>');

  var PRESETS = [
    { id: "classroom", name: "Google Classroom", title: "Classroom",
      icon: "https://ssl.gstatic.com/classroom/favicon.png" },
    { id: "drive", name: "Google Drive", title: "My Drive - Google Drive",
      icon: "https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png" },
    { id: "docs", name: "Google Docs", title: "Google Docs",
      icon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico" },
    { id: "slides", name: "Google Slides", title: "Google Slides",
      icon: "https://ssl.gstatic.com/docs/presentations/images/favicon5.ico" }
  ];

  function get() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; }
  }
  function save(c) {
    try { localStorage.setItem(KEY, JSON.stringify(c)); return true; } catch (e) { return false; }
  }
  function reset() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    apply();
  }

  function setIcon(href) {
    var old = document.querySelectorAll("link[rel~='icon']");
    for (var i = 0; i < old.length; i++) old[i].remove();
    var l = document.createElement("link");
    l.rel = "icon";
    l.href = href;
    document.head.appendChild(l);
  }

  function apply() {
    var c = get();
    if (c && c.title) document.title = c.title;
    setIcon(c && c.icon ? c.icon : DEFAULT_ICON);
  }

  window.SnowyCloak = {
    presets: PRESETS, defaultIcon: DEFAULT_ICON,
    get: get, save: save, reset: reset, apply: apply
  };

  apply();
  document.addEventListener("DOMContentLoaded", apply);
})();
