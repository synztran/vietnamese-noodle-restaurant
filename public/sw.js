const CACHE_NAME = "ngocmai-pwa-v2";
const STATIC_ASSETS = [
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
];

const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Mất kết nối — Hủ Tiếu Ngọc Mai</title>
  <style>
    body {
      margin: 0;
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #fffbf4;
      color: #1a1816;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      padding: 24px;
      text-align: center;
    }
    .card {
      max-width: 360px;
      background: #ffffff;
      border: 1px solid #e6dcc8;
      border-radius: 20px;
      padding: 28px 24px;
    }
    .seal {
      width: 52px;
      height: 52px;
      margin: 0 auto 14px;
      border-radius: 14px;
      background: #0f2e24;
      color: #f2c56b;
      font-size: 24px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    h1 { font-size: 20px; color: #0f2e24; margin: 0 0 8px; }
    p { font-size: 14px; color: #5c554c; margin: 0 0 20px; line-height: 1.5; }
    button {
      width: 100%;
      min-height: 46px;
      border: 0;
      border-radius: 12px;
      background: #0f2e24;
      color: #f2c56b;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="seal">梅</div>
    <h1>Mất kết nối mạng</h1>
    <p>Không thể tải dữ liệu mới từ quán Hủ Tiếu Ngọc Mai. Vui lòng kiểm tra Wi-Fi rồi thử lại.</p>
    <button onclick="location.reload()">Thử lại</button>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache live API responses (orders, revenue, history, settings, auth)
  if (url.pathname.startsWith("/api/")) return;

  // Navigation requests: Network-First with graceful Vietnamese offline page
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(
        () =>
          new Response(OFFLINE_HTML, {
            status: 503,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          })
      )
    );
    return;
  }

  // Static icons, fonts, and images: Cache-First with network fallback
  const isStaticAsset =
    request.destination === "image" ||
    request.destination === "font" ||
    STATIC_ASSETS.includes(url.pathname);

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
