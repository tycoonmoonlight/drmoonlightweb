import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject required").max(160),
  message: z.string().trim().min(10, "Tell us a bit more").max(4000),
  // honeypot
  website: z.string().max(0).optional(),
});

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ContactSchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot: silently succeed on bot submissions
    if (data.website) return { ok: true };

    // TODO: wire to email delivery.
    // Once Lovable Emails (or a connector like Resend/Brevo) is set up,
    // replace this block with a fetch to /lovable/email/transactional/send
    // or a connector-gateway call. The submission is logged server-side for now.
    console.log("[contact] new message", {
      name: data.name,
      email: data.email,
      subject: data.subject,
      length: data.message.length,
      at: new Date().toISOString(),
    });

    return { ok: true };
  });
