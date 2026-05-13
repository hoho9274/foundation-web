import webPush from "web-push";

const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "";
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY || "";
const vapidSubject = process.env.VAPID_SUBJECT || "mailto:admin@example.com";

let vapidConfigured = false;
if (
  vapidPublicKey &&
  vapidPrivateKey &&
  !vapidPublicKey.includes("placeholder") &&
  !vapidPrivateKey.includes("placeholder")
) {
  try {
    webPush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);
    vapidConfigured = true;
  } catch {
    console.warn("Invalid VAPID keys. Push notifications disabled.");
  }
}

export interface PushPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  data?: {
    url?: string;
    tag?: string;
  };
}

export async function sendPushNotification(
  subscription: {
    endpoint: string;
    keys: { p256dh: string; auth: string };
  },
  payload: PushPayload
) {
  if (!vapidConfigured) {
    return { success: false, error: "VAPID not configured" };
  }

  try {
    await webPush.sendNotification(subscription, JSON.stringify(payload));
    return { success: true };
  } catch (error: any) {
    // 410 Gone — subscription is expired or invalid
    if (error.statusCode === 410) {
      return { success: false, expired: true };
    }
    console.error("Push notification error:", error);
    return { success: false, error: error.message };
  }
}

export async function sendPushToSubscriptions(
  subscriptions: { endpoint: string; p256dh: string; auth: string }[],
  payload: PushPayload
) {
  const results: { endpoint: string; success: boolean; expired: boolean }[] =
    [];

  for (const sub of subscriptions) {
    const pushSubscription = {
      endpoint: sub.endpoint,
      keys: { p256dh: sub.p256dh, auth: sub.auth },
    };
    const result = await sendPushNotification(pushSubscription, payload);
    results.push({
      endpoint: sub.endpoint,
      success: result.success,
      expired: result.expired ?? false,
    });
  }

  return results;
}
