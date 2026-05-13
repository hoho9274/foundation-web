import { describe, expect, it } from "vitest";
import {
  sendPushNotification,
  sendPushToSubscriptions,
} from "../../src/services/notification.service";

describe("notification service", () => {
  const mockSubscription = {
    endpoint: "https://example.com/push",
    keys: {
      p256dh: "BPc5hPAToqBHYCLhNE0HT1Yx_TestKey",
      auth: "auth-token-test",
    },
  };

  const mockPayload = {
    title: "Test Notification",
    body: "This is a test",
    data: { url: "/dashboard" },
  };

  describe("sendPushNotification", () => {
    it("returns success: false when VAPID keys are not configured", async () => {
      const result = await sendPushNotification(mockSubscription, mockPayload);
      expect(result.success).toBe(false);
    });
  });

  describe("sendPushToSubscriptions", () => {
    it("processes each subscription and returns results", async () => {
      const subs = [
        { endpoint: "https://ep1.example.com", p256dh: "key1", auth: "auth1" },
        { endpoint: "https://ep2.example.com", p256dh: "key2", auth: "auth2" },
      ];

      const results = await sendPushToSubscriptions(subs, mockPayload);

      expect(results).toHaveLength(2);
      results.forEach((r) => {
        expect(r).toHaveProperty("endpoint");
        expect(r).toHaveProperty("success");
        expect(r).toHaveProperty("expired");
      });
    });

    it("returns empty results array for empty subscriptions", async () => {
      const results = await sendPushToSubscriptions([], mockPayload);
      expect(results).toHaveLength(0);
    });
  });
});
