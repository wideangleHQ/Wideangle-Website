/**
 * Centralized Contact & WhatsApp Business Configuration
 *
 * NOTE FOR BUSINESS OWNER:
 * Configured WhatsApp business phone number (+91 77880 60261)
 * Format requirement: International country code without '+' symbol, spaces, or hyphens.
 */

export const CONTACT_SERVICES = [
  "Media & Film Production",
  "Website & Technology",
  "Branding & Creative",
  "Innovation & Robotics",
  "Community & Collaboration",
  "Something Else",
] as const;

export type ContactService = (typeof CONTACT_SERVICES)[number];

export const contactConfig = {
  // Configured WhatsApp business phone number (+91 77880 60261)
  whatsAppNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, "") ||
    "917788060261",

  whatsAppMessage:
    "Hello WideAngle Team! I'd love to connect and discuss a potential project. Let's talk!",

  headline: "Let’s make something extraordinary.",
  supportingText:
    "Have an idea, a project or something ambitious in mind? Tell us about it. Let’s start a conversation.",
  reassurance: "No complicated forms. Just a conversation.",
  ctaMicrocopy: "Your next big idea is one conversation away.",

  directOption: {
    title: "Prefer to message us directly?",
    subtitle: "Start a conversation with our team on WhatsApp.",
    buttonLabel: "Open WhatsApp",
    defaultMessage:
      "Hello WideAngle Team! I'd like to know more about your services. Could we connect?",
  },
} as const;

export interface WhatsAppMessageParams {
  name: string;
  service: string;
  message?: string;
}

/**
 * Generates a clean, properly URL-encoded WhatsApp click-to-chat link
 * conforming to: https://wa.me/NUMBER?text=ENCODED_MESSAGE
 */
export function buildWhatsAppUrl(params: WhatsAppMessageParams): string {
  const trimmedName = params.name.trim();
  const trimmedService = params.service.trim();
  const trimmedMessage = params.message?.trim();

  const lines = [
    "Hello WideAngle Team!",
    "",
    `I'm ${trimmedName}.`,
    "",
    `I'd like to discuss: ${trimmedService}`,
  ];

  if (trimmedMessage) {
    lines.push("", "A little about my requirement:", trimmedMessage);
  }

  lines.push("", "Looking forward to connecting with you.");

  const fullMessage = lines.join("\n");
  const encoded = encodeURIComponent(fullMessage);
  const number = contactConfig.whatsAppNumber.replace(/[^0-9]/g, "");

  return `https://wa.me/${number}?text=${encoded}`;
}

/**
 * Generates the direct WhatsApp click-to-chat URL with default enquiry message
 */
export function buildDirectWhatsAppUrl(): string {
  const encoded = encodeURIComponent(contactConfig.directOption.defaultMessage);
  const number = contactConfig.whatsAppNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${number}?text=${encoded}`;
}

/** Default quick WhatsApp URL */
export const whatsAppUrl = `https://wa.me/${contactConfig.whatsAppNumber}?text=${encodeURIComponent(contactConfig.whatsAppMessage)}`;

/** Footer "Consult CTO" CTA: same number, its own predefined message. Opens WhatsApp; nothing is sent automatically. */
export const consultCtoMessage =
  "Hello WideAngle Team! I'd like to consult with your CTO regarding a potential project. Could we connect?";
export const consultCtoUrl = `https://wa.me/${contactConfig.whatsAppNumber}?text=${encodeURIComponent(consultCtoMessage)}`;
