const CACHE_NAME = 'propdf-offline-v2';
const BASE = 'https://' + 'cdn.jsdelivr.net/npm/';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  BASE + 'pdf-lib@1.17.1/dist/pdf-lib.min.js',
  BASE + 'jspdf@2.5.1/dist/jspdf.umd.min.js',
  BASE + 'pdfjs-dist@2.7.570/build/pdf.min.js',
  BASE + 'pdfjs-dist@2.7.570/build/pdf.worker.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
