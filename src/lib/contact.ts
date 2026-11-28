export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * Integration point for the contact form. No backend exists yet, so this rejects
 * instead of faking success. Replace the body with the real API/server action call.
 */
export async function submitContactForm(payload: ContactPayload): Promise<void> {
  void payload;
  throw new Error("Contact form is not connected to a backend yet.");
}
