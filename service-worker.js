// Minimal offline-shell cache for the Training & Development Plan PWA.
// Caches the app shell (HTML/CSS/JS is all inline in index.html) so the app
// opens instantly even with a flaky connection. Live data still requires a
// network call to the Google Sheets API, same as before.
var CACHE_NAME = "td-plan-shell-v1";
var SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_FILES);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names
          .filter(function (name) { return name !== CACHE_NAME; })
          .map(function (name) { return caches.delete(name); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Network-first for navigation/API-like requests, cache-first fallback for the shell.
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return; // never cache POST/PUT calls to the Sheets API

  var url = new URL(req.url);
  // Never intercept calls to Google's APIs/auth — always go to the network.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    })
  );
});
