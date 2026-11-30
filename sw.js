/* Service worker: permite abrir o site offline e com internet ruim.
   Estratégia: tenta sempre a versão mais nova na internet; se não
   conseguir, usa a cópia guardada no aparelho. Assim, quando você
   atualizar os textos, a mudança aparece na próxima vez que ela abrir. */

const CACHE = "micaela-v2";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/conteudo.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const req = evento.request;
  if (req.method !== "GET") return;

  evento.respondWith(
    fetch(req)
      .then((resposta) => {
        if (resposta && resposta.status === 200 && resposta.type === "basic") {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copia)).catch(() => {});
        }
        return resposta;
      })
      .catch(() =>
        caches.match(req).then((emCache) => emCache || caches.match("./index.html"))
      )
  );
});
