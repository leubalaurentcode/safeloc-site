/* Service worker de LocaFiles : rend l'application utilisable hors connexion. */
const VERSION = 'ffe69cb2a6ea';
const CACHE = `safeloc-${VERSION}`;
const PRECACHE = ["./","assets/delete-DlRAuvUp.js","assets/delete-DqHcbEKy.js","assets/index-C_3jq6WP.js","assets/index-DqX_-LQK.css","assets/index.esm-BpJwXU3W.js","assets/index.esm-CgwTGUp6.js","assets/index.esm-DGb473wC.js","assets/index.esm-DYNKXAEc.js","assets/lost-BJc_AYP9.js","assets/lost-WRGzIRTk.js","assets/privacy-BIy58F-L.js","assets/privacy-DIGM8PIC.js","secours.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/favicon-32.png","icons/mark-96.png"];

/**
 * La configuration du déploiement (projet Firebase…). Sans elle, l'application ne sait pas à quel compte
 * se relier : une copie est donc toujours gardée, mais le réseau garde la priorité.
 */
const CONFIG = './config.js';
/** Attente du réseau quand une copie existe, et quand il n'y en a pas. */
const PATIENCE = 3000;
const LAST_CHANCE = 10000;

/** Un site en panne répond une erreur, un portail Wi-Fi une page web : ni l'une ni l'autre n'est la configuration. */
const usable = (res) => !!res && res.ok && !/html/i.test(res.headers.get('Content-Type') || '');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** La copie de cette version ; à défaut, celle d'une version précédente. */
async function keptConfig() {
  return (await (await caches.open(CACHE)).match(CONFIG, { ignoreVary: true })) || caches.match(CONFIG, { ignoreVary: true });
}

/** Demande la configuration au réseau et en garde une copie si elle est bonne ; rend la réponse, ou undefined. */
async function freshConfig() {
  try {
    const res = await fetch(new Request(CONFIG, { cache: 'no-cache' }));
    // (Sans place pour la copie, la réponse sert quand même.)
    if (usable(res)) await caches.open(CACHE).then((cache) => cache.put(CONFIG, res.clone())).catch(() => {});
    return res;
  } catch {
    return undefined;
  }
}

/** Range une copie de la configuration dans le cache de cette version. N'échoue jamais : l'installation ne doit pas en dépendre. */
async function keepConfig() {
  try {
    const kept = await keptConfig();
    if (usable(await Promise.race([freshConfig(), wait(LAST_CHANCE)])) || !kept) return;
    await (await caches.open(CACHE)).put(CONFIG, kept);
  } catch {
    /* elle sera gardée à la prochaine ouverture en ligne */
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' })));
      await keepConfig();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Avant d'effacer les versions précédentes : la configuration qu'elles sont peut-être seules à avoir.
      const cache = await caches.open(CACHE);
      const kept = await keptConfig();
      if (kept && !(await cache.match(CONFIG, { ignoreVary: true }))) await cache.put(CONFIG, kept);
      for (const key of await caches.keys()) {
        if (key.startsWith('safeloc-') && key !== CACHE) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

// La nouvelle version ne prend la main que lorsque l'utilisateur l'accepte.
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // connexion au compte : toujours en direct
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;
  if (url.pathname === new URL(CONFIG, scope).pathname) {
    const fresh = freshConfig();
    event.waitUntil(fresh);
    event.respondWith(
      (async () => {
        const kept = await keptConfig();
        const res = await Promise.race([fresh, wait(kept ? PATIENCE : LAST_CHANCE)]);
        // Rien de bon et aucune copie : une erreur, jamais une configuration inventée (l'application demandera Internet).
        return usable(res) ? res : kept || res || Response.error();
      })(),
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then((hit) => {
      if (hit) return hit;
      if (req.mode === 'navigate') return caches.match('./').then((shell) => shell || fetch(req));
      return fetch(req);
    }),
  );
});
