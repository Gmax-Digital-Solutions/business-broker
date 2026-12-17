import "server-only";

type LeadNotification = {
  /** Human-readable form name, e.g. "Contact inquiry". */
  form: string;
  fields: Record<string, string | number | boolean | null | undefined>;
};

/**
 * Real email is sent only when DEMO_MODE is not "true" and RESEND_API_KEY,
 * LEAD_NOTIFICATION_EMAIL and RESEND_FROM_EMAIL are all set. Otherwise the
 * submission is logged to the console and nothing leaves the server.
 */
export function isEmailDeliveryEnabled() {
  return (
    process.env.DEMO_MODE !== "true" &&
    Boolean(process.env.RESEND_API_KEY) &&
    Boolean(process.env.LEAD_NOTIFICATION_EMAIL) &&
    Boolean(process.env.RESEND_FROM_EMAIL)
  );
}

/** Never throws: a failed notification must not fail the form submission. */
export async function sendLeadNotification({
  form,
  fields,
}: LeadNotification): Promise<void> {
  if (!isEmailDeliveryEnabled()) {
    console.info(`[demo] ${form} received; email delivery is off.`, fields);
    return;
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const text = Object.entries(fields)
      .map(([key, value]) => `${key}: ${value ?? "-"}`)
      .join("\n");
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.LEAD_NOTIFICATION_EMAIL!,
      subject: `New ${form.toLowerCase()}`,
      text,
    });

    if (error) {
      console.error(`Could not send the ${form} notification.`, error);
    }
  } catch (error) {
    console.error(`Could not send the ${form} notification.`, error);
  }
}
