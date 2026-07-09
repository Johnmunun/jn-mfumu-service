import Image from "next/image";
import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { HomeGallery } from "@/components/home-gallery";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { statIcons, valueIcons } from "@/lib/icons";
import {
  about,
  gallery,
  images,
  services,
  stats,
  testimonials,
  valueItems,
} from "@/lib/site-data";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="bg-white px-6 py-24 sm:px-10 lg:px-4">
        <Reveal>
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="Pourquoi nous choisir ?"
              title="Des chiffres qui reflètent notre engagement"
              description="Une équipe structurée, des prestations fiables et une relation de confiance durable."
              align="center"
            />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = statIcons[stat.label];

                return (
                  <Reveal key={stat.label} delay={index * 100}>
                    <article className="text-center">
                      <div className="mx-auto mb-4 h-px w-12 bg-brand-orange" />
                      {Icon && (
                        <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                          <Icon className="h-5 w-5" />
                        </div>
                      )}
                      <p className="text-4xl font-extrabold text-brand-blue">{stat.value}</p>
                      <p className="mt-2 text-sm text-brand-gray">{stat.label}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-brand-gray-light/50 px-6 py-16 sm:px-10 lg:px-4">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Nos services"
              title="Des prestations professionnelles pour chaque besoin"
              description="Découvrez notre offre complète, présentée avec clarté et professionnalisme."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={index * 80}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center" delay={200}>
            <Link href="/services" className="btn-primary">
              Voir tous les services
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-4">
        <Reveal>
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 rounded-3xl bg-white p-8 shadow-sm lg:grid-cols-2 lg:p-12">
            <Reveal direction="left" className="relative h-80 overflow-hidden rounded-2xl">
              <Image
                src={images.about}
                alt="Équipe JN MFUMU SERVICE"
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal direction="right" delay={150}>
              <SectionHeading
                eyebrow="À propos"
                title="Qui sommes-nous ?"
                description={about.who}
              />
              <ul className="mt-6 space-y-3">
                {valueItems.map((value) => {
                  const Icon = valueIcons[value.label];

                  return (
                    <li
                      key={value.label}
                      className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                    >
                      {Icon && (
                        <Icon className="h-5 w-5 shrink-0 text-brand-orange" />
                      )}
                      <span>{value.label}</span>
                    </li>
                  );
                })}
              </ul>
              <Link href="/a-propos" className="btn-primary mt-8">
                En savoir plus
              </Link>
            </Reveal>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-6 w-full max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-blue px-8 py-6 text-white sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-7 text-slate-200">
              Rejoignez les entreprises et institutions qui nous font confiance
              pour leurs besoins multiservices.
            </p>
            <Link
              href="/contact"
              className="rounded-full border border-brand-orange bg-brand-orange px-6 py-3 text-sm font-semibold text-white hover:bg-brand-orange-dark"
            >
              Contactez-nous
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-white px-6 py-16 sm:px-10 lg:px-4">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Galerie"
              title="Nos réalisations en images"
              description="Événements, sécurité, préceptorat, traiteur et couverture médiatique."
              align="center"
            />
          </Reveal>
          <Reveal className="mt-10" delay={120}>
            <HomeGallery items={gallery} />
          </Reveal>
          <Reveal className="mt-8 text-center" delay={200}>
            <Link
              href="/galerie"
              className="inline-flex rounded-full border border-brand-gray-light px-6 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-gray-light/50"
            >
              Voir la galerie complète
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-gray-light/50 px-6 py-16 sm:px-10 lg:px-4">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Témoignages"
              title="Ce que disent nos clients"
              description="La confiance de nos partenaires est notre meilleure référence."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 100}>
                <article className="card-animated rounded-2xl border border-brand-gray-light bg-white p-6 shadow-sm">
                  <Quote className="mb-4 h-8 w-8 text-orange-200" />
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: item.rating }).map((_, starIndex) => (
                      <Star
                        key={`${item.name}-${starIndex}`}
                        className="h-4 w-4 fill-brand-orange text-brand-orange"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <p className="mt-4 text-sm font-semibold text-brand-blue">
                    {item.name}
                  </p>
                  <p className="text-xs text-brand-gray">{item.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 lg:px-4">
        <Reveal>
          <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-brand-blue via-[#0f2238] to-brand-blue-light p-8 text-center text-white sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Prêt à démarrer votre projet avec nous ?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-200">
              Demandez un devis personnalisé et recevez une proposition adaptée à
              votre besoin.
            </p>
            <Link href="/devis" className="btn-primary mt-7">
              Demander un devis
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
