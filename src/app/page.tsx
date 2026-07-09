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
  testimonialNameColors,
  testimonials,
  valueItems,
} from "@/lib/site-data";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-4 lg:py-24">
        <Reveal>
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="Pourquoi nous choisir ?"
              title="Des chiffres qui reflètent notre engagement"
              description="Une équipe structurée, des prestations fiables et une relation de confiance durable."
              align="center"
            />
            <div className="mt-8 grid grid-cols-2 gap-5 sm:mt-12 sm:gap-8 lg:grid-cols-4">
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
                      <p className="text-3xl font-extrabold text-brand-blue lg:text-4xl">{stat.value}</p>
                      <p className="mt-1 text-xs text-brand-gray sm:mt-2 sm:text-sm">{stat.label}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-brand-gray-light/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-4">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Nos services"
              title="Des prestations professionnelles pour chaque besoin"
              description="Découvrez notre offre complète, présentée avec clarté et professionnalisme."
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={index * 80}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center sm:mt-10" delay={200}>
            <Link href="/services" className="btn-primary w-full justify-center sm:w-auto">
              Voir tous les services
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-4">
        <Reveal>
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 rounded-2xl bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-12">
            <Reveal direction="left" className="relative h-52 overflow-hidden rounded-2xl sm:h-80 lg:h-80">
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
              <Link href="/a-propos" className="btn-primary mt-6 w-full justify-center sm:mt-8 sm:w-auto">
                En savoir plus
              </Link>
            </Reveal>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-6 w-full max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-brand-blue px-5 py-5 text-center text-white sm:flex-row sm:items-center sm:px-8 sm:py-6 sm:text-left">
            <p className="max-w-xl text-sm leading-7 text-slate-200">
              Rejoignez les entreprises et institutions qui nous font confiance
              pour leurs besoins multiservices.
            </p>
            <Link
              href="/contact"
              className="w-full rounded-full border border-brand-orange bg-brand-orange px-6 py-3 text-center text-sm font-semibold text-white hover:bg-brand-orange-dark sm:w-auto"
            >
              Contactez-nous
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-4">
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

      <section className="bg-brand-gray-light/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-4">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Témoignages"
              title="Ce que disent nos clients"
              description="La confiance de nos partenaires est notre meilleure référence."
              align="center"
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 100}>
                <article className="card-animated rounded-2xl border border-brand-gray-light bg-white p-5 shadow-sm sm:p-6">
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
                  <p
                    className={`mt-4 text-sm font-semibold ${testimonialNameColors[item.nameColor]}`}
                  >
                    {item.name}
                  </p>
                  <p className="text-xs text-brand-gray">{item.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-4">
        <Reveal>
          <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue via-[#0f2238] to-brand-blue-light p-6 text-center text-white sm:rounded-3xl sm:p-12">
            <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl">
              Prêt à démarrer votre projet avec nous ?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-200">
              Demandez un devis personnalisé et recevez une proposition adaptée à
              votre besoin.
            </p>
            <Link href="/devis" className="btn-primary mt-6 w-full justify-center sm:mt-7 sm:w-auto">
              Demander un devis
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
