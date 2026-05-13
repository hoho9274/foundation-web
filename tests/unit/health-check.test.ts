import { describe, expect, it } from "vitest";

function healthCheck() {
  return {
    status: "ok",
    service: "foundation-web",
    timestamp: new Date().toISOString(),
  };
}

describe("healthCheck", () => {
  it("returns ok status", () => {
    const result = healthCheck();
    expect(result.status).toBe("ok");
  });

  it("returns the service name", () => {
    const result = healthCheck();
    expect(result.service).toBe("foundation-web");
  });

  it("returns an ISO timestamp", () => {
    const result = healthCheck();
    expect(new Date(result.timestamp).toISOString()).toBe(result.timestamp);
  });
});
