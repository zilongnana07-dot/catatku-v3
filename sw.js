self.addEventListener('install', event => {
    console.log('CatatKu V3 berhasil di-install');
});

self.addEventListener('fetch', event => {
    event.respondWith(fetch(event.request));
});