// tickwick.app — shared script.
// When the app is live on the App Store, put its link here (https://apps.apple.com/app/id…): every
// "Coming soon on the App Store" button on the site becomes a download link. Apple asks for its official
// badge artwork for App Store links: see site/README.md.
var APP_STORE_URL = "";

(function () {
  if (!APP_STORE_URL) return;
  document.querySelectorAll("[data-store]").forEach(function (el) {
    var a = document.createElement("a");
    a.className = el.className.replace("is-soon", "").trim();
    a.href = APP_STORE_URL;
    a.innerHTML = '<span class="apple-line"><small>Download on the</small>App Store</span>';
    el.replaceWith(a);
  });
})();
