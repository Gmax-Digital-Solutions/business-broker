import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { isEmailDeliveryEnabled, sendLeadNotification } from "./lead-notifications";

const { send } = vi.hoisted(() => ({ send: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const ENV_KEYS = [
  "DEMO_MODE",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "LEAD_NOTIFICATION_EMAIL",
] as const;

describe("sendLeadNotification", () => {
  beforeEach(() => {
    send.mockReset().mockResolvedValue({ data: { id: "1" }, error: null });
    vi.spyOn(console, "info").mockImplementation(() => {});
    for (const key of ENV_KEYS) vi.stubEnv(key, "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("only logs when RESEND_API_KEY is not set", async () => {
    await sendLeadNotification({ form: "Contact inquiry", fields: { a: 1 } });

    expect(isEmailDeliveryEnabled()).toBe(false);
    expect(send).not.toHaveBeenCalled();
    expect(console.info).toHaveBeenCalled();
  });

  it("only logs in DEMO_MODE even when Resend is configured", async () => {
    vi.stubEnv("DEMO_MODE", "true");
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("RESEND_FROM_EMAIL", "from@example.com");
    vi.stubEnv("LEAD_NOTIFICATION_EMAIL", "to@example.com");

    await sendLeadNotification({ form: "Contact inquiry", fields: {} });

    expect(send).not.toHaveBeenCalled();
  });

  it("sends through Resend when fully configured and not in demo mode", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("RESEND_FROM_EMAIL", "from@example.com");
    vi.stubEnv("LEAD_NOTIFICATION_EMAIL", "to@example.com");

    await sendLeadNotification({
      form: "Contact inquiry",
      fields: { email: "a@example.com" },
    });

    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "from@example.com",
        to: "to@example.com",
        text: "email: a@example.com",
      }),
    );
  });
});
