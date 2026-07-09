import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { socialIcons } from "@/lib/icons";
import { company, phones } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact | JN MFUMU SERVICE",
  description: "Contactez JN MFUMU SERVICE par téléphone, WhatsApp, email ou formulaire.",
};

export default function ContactPage() {
  return (
    <main className="px-4 py-10 sm:px-6 sm:py-12 lg:px-4">
      <section className="mx-auto w-full max-w-6xl rounded-2xl bg-gradient-to-r from-brand-blue to-brand-blue-light p-6 text-white sm:rounded-3xl sm:p-10">
        <SectionHeading
          eyebrow="Contact"
          title="Restons en contact"
          description="Notre équipe est disponible pour répondre à vos questions et étudier vos besoins."
          theme="light"
        />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-6xl gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Informations</h2>

          <div className="mt-6 space-y-5">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Phone className="h-4 w-4 text-brand-orange" />
                Téléphone
              </p>
              <div className="grid gap-2">
                {phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <MessageCircle className="h-4 w-4 text-brand-orange" />
                WhatsApp
              </p>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-100"
              >
                Discuter sur WhatsApp
              </a>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Mail className="h-4 w-4 text-brand-orange" />
                Email
              </p>
              <a
                href={`mailto:${company.email}`}
                className="text-sm text-slate-700 hover:text-slate-900"
              >
                {company.email}
              </a>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <MapPin className="h-4 w-4 text-brand-orange" />
                Adresse
              </p>
              <p className="text-sm text-slate-700">{company.address}</p>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Share2 className="h-4 w-4 text-brand-orange" />
                Réseaux sociaux
              </p>
              <div className="flex flex-wrap gap-2">
                {company.socials.map((social) => {
                  const Icon = socialIcons[social.label];

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      {Icon && <Icon className="h-4 w-4" />}
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <Link
            href="/devis"
            className="btn-primary mt-8 w-full justify-center sm:w-auto"
          >
            Demander un devis
          </Link>
        </article>

        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <iframe
            title="Localisation JN MFUMU SERVICE"
            src={company.mapEmbed}
            className="h-full min-h-[280px] w-full sm:min-h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </article>
      </section>
    </main>
  );
}
