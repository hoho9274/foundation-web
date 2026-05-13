// Service Worker for Web Push Notifications
self.addEventListener("push", (event) => {
  if (!event.data) return;

  try {
    const payload = event.data.json();
    const { title, body, icon, badge, data } = payload;

    const options = {
      body: body || "",
      icon: icon || "/icon-192.png",
      badge: badge || "/icon-192.png",
      data: data || {},
      requireInteraction: false,
      tag: data?.tag || "default",
    };

    event.waitUntil(self.registration.showNotification(title, options));
  } catch {
    // If JSON parsing fails, use raw text as title
    event.waitUntil(
      self.registration.showNotification(event.data.text(), {
        icon: "/icon-192.png",
      })
    );
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const urlToOpen = event.notification.data?.url || "/";

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((windowClients) => {
        // Focus existing window if available
        for (const client of windowClients) {
          if (client.url.includes(self.location.origin) && "focus" in client) {
            return client.focus();
          }
        }
        // Open new window
        if (clients.openWindow) {
          return clients.openWindow(urlToOpen);
        }
      })
  );
});
