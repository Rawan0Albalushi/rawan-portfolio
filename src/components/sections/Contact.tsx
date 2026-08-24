"use client";

import type { FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { profile } from "@/lib/data/profile";
import { getCaseStudies } from "@/lib/data/projects";

export function Contact() {
  const { t, locale } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const subject = encodeURIComponent(
      locale === "ar"
        ? `رسالة من الموقع — ${name || "زائر"}`
        : `Portfolio inquiry from ${name || "a visitor"}`,
    );
    const body = encodeURIComponent(
      locale === "ar"
        ? `الاسم: ${name}\nالبريد: ${email}\n\n${message}`
        : `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <AnimatedSection
      id="contact"
      className="py-28 md:py-36 lg:py-40 bg-beige"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              number={getCaseStudies().length > 0 ? "07" : "06"}
              label={t.contact.label}
              heading={t.contact.heading}
              subheading={t.contact.subheading}
              headingId="contact-heading"
            />

            <FadeIn className="space-y-8 mt-2">
              <div>
                <p className="text-sm tracking-[0.16em] uppercase text-charcoal/55 mb-2.5">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-burgundy hover:text-dark-burgundy hover:translate-x-0.5 rtl:hover:-translate-x-0.5 transition-all duration-300 font-medium"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  {profile.email}
                </a>
              </div>

              <div>
                <p className="text-sm tracking-[0.16em] uppercase text-charcoal/55 mb-2.5">
                  {t.contact.phoneLabel}
                </p>
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2.5 text-burgundy hover:text-dark-burgundy hover:translate-x-0.5 rtl:hover:-translate-x-0.5 transition-all duration-300 font-medium"
                  dir="ltr"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {profile.phone}
                </a>
              </div>

              <div>
                <p className="text-sm tracking-[0.16em] uppercase text-charcoal/55 mb-2.5">
                  {t.contact.locationLabel}
                </p>
                <p className="inline-flex items-center gap-2.5 text-charcoal/80">
                  <MapPin className="h-5 w-5 text-burgundy" aria-hidden="true" />
                  {profile.location[locale]}
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <form
              className="bg-soft-white border border-charcoal/8 p-8 md:p-12 transition-shadow duration-500 hover:shadow-[0_24px_60px_-32px_rgba(66,17,31,0.28)]"
              onSubmit={handleSubmit}
              aria-labelledby="contact-heading"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm tracking-wide uppercase text-charcoal/60 mb-2.5"
                  >
                    {t.contact.formName}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="w-full px-4 py-3.5 bg-beige/40 border border-charcoal/10 text-base text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-burgundy transition-colors rounded-sm"
                    placeholder={t.contact.formName}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm tracking-wide uppercase text-charcoal/60 mb-2.5"
                  >
                    {t.contact.formEmail}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-3.5 bg-beige/40 border border-charcoal/10 text-base text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-burgundy transition-colors rounded-sm"
                    placeholder={t.contact.formEmail}
                  />
                </div>
              </div>

              <div className="mb-8">
                <label
                  htmlFor="contact-message"
                  className="block text-sm tracking-wide uppercase text-charcoal/60 mb-2.5"
                >
                  {t.contact.formMessage}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3.5 bg-beige/40 border border-charcoal/10 text-base text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-burgundy transition-colors rounded-sm resize-y min-h-[140px]"
                  placeholder={t.contact.formMessage}
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                <Send className="h-5 w-5" aria-hidden="true" />
                {t.contact.formSubmit}
              </Button>

              <p className="mt-5 text-sm text-charcoal/55 italic">
                {t.contact.formNote}
              </p>
            </form>
          </FadeIn>
        </div>
      </div>
    </AnimatedSection>
  );
}
