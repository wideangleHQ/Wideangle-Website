import { PENDING, contact } from "@/data/home";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-hidden">
      <div className="frame grid gap-y-14 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="type-hero uppercase" data-reveal>
            {contact.headline}
          </h2>
          <p className="type-lead mt-8 max-w-[36ch]" data-reveal>
            {contact.description ?? <span className="pending">{PENDING.description}</span>}
          </p>
          <dl className="type-label mt-12 grid gap-4 text-white/45" data-reveal>
            <div className="flex gap-6">
              <dt className="w-14">Email</dt>
              <dd className="normal-case text-white/80">{contact.email ?? <span className="pending">[Email pending]</span>}</dd>
            </div>
            <div className="flex gap-6">
              <dt className="w-14">Phone</dt>
              <dd className="normal-case text-white/80">{contact.phone ?? <span className="pending">[Phone pending]</span>}</dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-24" data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
