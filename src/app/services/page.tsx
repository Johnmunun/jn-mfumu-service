import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { images, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Nos Services | JN MFUMU SERVICE",
  description:
    "Découvrez les 9 prestations professionnelles proposées par JN MFUMU SERVICE.",
};

export default function ServicesPage() {
  return (
    <main className="px-6 py-12 sm:px-10 lg:px-4">
      <Reveal>
        <section className="mx-auto grid w-full max-w-6xl items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-blue to-brand-blue-light p-8 text-white sm:p-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Nos services"
            title="Une offre multiservices complète"
            description="Neuf prestations professionnelles pour répondre aux besoins des particuliers, entreprises et institutions."
            theme="light"
          />
        </div>
        <div className="relative h-64 overflow-hidden rounded-2xl sm:h-72">
          <Image
            src={images.servicesHero}
            alt="Services JN MFUMU SERVICE"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        </section>
      </Reveal>

      <section className="mx-auto mt-10 grid w-full max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.slug} delay={index * 70}>
            <ServiceCard service={service} index={index} />
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="mx-auto mt-10 w-full max-w-6xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
        <h2 className="text-2xl font-bold text-slate-900">Besoin d'une prestation ?</h2>
        <p className="mt-3 text-slate-600">
          Contactez-nous pour une proposition adaptée à votre contexte.
        </p>
        <Link
          href="/devis"
          className="btn-primary mt-6"
        >
          Demander un devis
        </Link>
        </section>
      </Reveal>
    </main>
  );
}
