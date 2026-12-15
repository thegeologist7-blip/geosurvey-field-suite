/* GEOSURVEY FIELD SUITE - Service Worker
 * Estrategia: navegación network-first; recursos locales cache-first con actualización.
 * Incrementar CACHE_NAME cuando se publique una nueva versión de los recursos.
 */
const CACHE_PREFIX = "geosurvey-";
const CACHE_NAME = `${CACHE_PREFIX}v1.0.0`;

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon-512.png",
  "./assets/favicon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Un recurso ausente no debe impedir la instalación del SW durante el montaje inicial.
    await Promise.allSettled(
      APP_SHELL.map(async (url) => {
        try {
          const response = await fetch(url, { cache: "reload" });
          if (response.ok) await cache.put(url, response);
        } catch (error) {
          // Se intentará recuperar el recurso en la siguiente visita con conexión.
        }
      })
    );
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return (
          await caches.match(request) ||
          await caches.match("./index.html") ||
          Response.error()
        );
      }
    })());
    return;
  }

  // No cachear endpoints no-GET ni respuestas opacas de otros orígenes.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    const networkPromise = fetch(request).then(async (response) => {
      if (response && response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    });

    if (cached) {
      event.waitUntil(networkPromise.catch(() => undefined));
      return cached;
    }
    return networkPromise;
  })());
});
