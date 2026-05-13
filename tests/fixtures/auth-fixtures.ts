import type { Profile } from "../../src/types/supabase";

export const mockUser = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "test@example.com",
  phone: "",
  created_at: "2026-01-01T00:00:00.000Z",
};

export const mockProfile: Profile = {
  id: mockUser.id,
  display_name: "Test User",
  avatar_url: null,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

export const mockPushSubscription = {
  endpoint: "https://fcm.googleapis.com/fcm/send/test",
  keys: {
    p256dh: "BPc5hPAToqBHYCLhNE0HT1Yx_TestKey",
    auth: "auth-token-test",
  },
};

export const mockSession = {
  access_token: "mock-access-token",
  refresh_token: "mock-refresh-token",
  expires_at: Date.now() + 3600,
  user: mockUser,
};
