/* Meu Controle Financeiro — service worker.
   Atualização sem excluir o atalho: o SW novo instala, assume na hora
   (skipWaiting + clients.claim) e limpa os caches antigos. O app pede a
   verificação ao abrir/voltar (registration.update) e oferece
   "Atualizar agora". Nada aqui apaga localStorage/dados do usuário. */
const C = 'fin-v113';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png',
              './icon-512.png', './vendor/zxing.min.js', './vendor/html2canvas.min.js',
              './vendor/jspdf.umd.min.js', './vendor/xlsx.full.min.js', './i18n.js'];

self.addEventListener('install', e => {
  /* cache:'reload' fura o cache HTTP: o precache guarda os arquivos novos */
  e.waitUntil(caches.open(C)
    .then(c => Promise.all(CORE.map(u =>
      fetch(new Request(u, { cache: 'reload' }))
        .then(r => { if (r.ok) return c.put(u, r); })
        .catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== C && k !== 'fin-ocr-v1').map(k => caches.delete(k))))
    .then(() => clients.claim()));
});

/* O app pode pedir para o SW em espera assumir já (botão Atualizar agora) */
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/vendor/ocr/')) {
    /* Leitor de cupom (OCR): cache-first em cache próprio que sobrevive às
       atualizações — baixa uma vez, depois lê foto até offline. */
    e.respondWith(caches.open('fin-ocr-v1').then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => {
      if (r.ok) c.put(e.request, r.clone());
      return r;
    }))));
    return;
  }
  const isPage = e.request.mode === 'navigate' ||
                 /\.(html)$/.test(u.pathname) || u.pathname.endsWith('/');
  const isCode = /\.(js|json)$/.test(u.pathname);
  if (isPage || isCode) {
    /* Network-first sem cache HTTP: nunca serve HTML/JS velho havendo rede;
       offline, cai para a cópia guardada (app abre mesmo sem internet). */
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: isPage })
      .then(m => m || caches.match('./index.html'))));
  } else {
    /* Ícones/imagens: cache-first (mudam raramente e o cache troca a cada versão) */
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
      return r;
    })));
  }
});
