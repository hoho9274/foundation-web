"use client";

import { Button } from "@/components/ui/Button";
import { appConfig } from "@/config";
import { useCallback, useEffect, useState } from "react";

type PermissionState = "prompt" | "granted" | "denied" | "unsupported";

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function PushNotificationManager() {
  const [permission, setPermission] = useState<PermissionState>("prompt");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const checkSupport = useCallback(() => {
    if (typeof window === "undefined") return false;
    if (!("serviceWorker" in navigator)) return false;
    if (!("PushManager" in window)) return false;
    return true;
  }, []);

  const updateState = useCallback(async () => {
    if (!checkSupport()) {
      setPermission("unsupported");
      return;
    }

    const currentPermission = Notification.permission;
    setPermission(currentPermission as PermissionState);

    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      setSubscribed(!!subscription);
    } catch {
      // Swallow - push subscription check failed
    }
  }, [checkSupport]);

  useEffect(() => {
    updateState();
  }, [updateState]);

  const handleSubscribe = useCallback(async () => {
    setLoading(true);
    setMessage(null);

    try {
      const permResult = await Notification.requestPermission();
      setPermission(permResult as PermissionState);

      if (permResult !== "granted") {
        setMessage("Notification permission denied. Enable in browser settings.");
        return;
      }

      const registration = await navigator.serviceWorker.ready;

      const vapidKey = appConfig.vapidPublicKey;
      if (!vapidKey) {
        setMessage("VAPID public key not configured. Add NEXT_PUBLIC_VAPID_PUBLIC_KEY to .env.");
        return;
      }

      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidKey),
      });

      const response = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription),
      });

      if (response.ok) {
        setSubscribed(true);
        setMessage("Notifications enabled!");
      } else {
        setMessage("Failed to save subscription. Try again.");
      }
    } catch (err) {
      setMessage("Failed to subscribe. Check browser settings.");
      console.error("Push subscription error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUnsubscribe = useCallback(async () => {
    setLoading(true);
    setMessage(null);

    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();

      if (subscription) {
        await fetch("/api/push/subscribe", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        });

        await subscription.unsubscribe();
        setSubscribed(false);
        setMessage("Notifications disabled.");
      }
    } catch {
      setMessage("Failed to unsubscribe. Try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  if (permission === "unsupported") {
    return (
      <div className="rounded-lg border border-slate-200 dark:border-slate-700 p-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Push notifications are not supported in this browser.
        </p>
      </div>
    );
  }

  if (permission === "denied") {
    return (
      <div className="rounded-lg border border-slate-200 dark:border-slate-700 p-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Notifications are blocked. Enable them in your browser settings to
          receive push notifications.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            Push Notifications
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {subscribed
              ? "You are subscribed to push notifications."
              : "Get notified directly in your browser."}
          </p>
          {message && (
            <p className="mt-2 text-sm font-medium text-primary-600 dark:text-primary-400">
              {message}
            </p>
          )}
        </div>
        <div className="shrink-0">
          {subscribed ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handleUnsubscribe}
              loading={loading}
            >
              Disable
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={handleSubscribe}
              loading={loading}
            >
              Enable Notifications
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
