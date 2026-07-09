import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { serviceIcons } from "@/lib/icons";
import { company, heroFeatures, images } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue via-[#0f2238] to-brand-blue-light pb-36 pt-28 sm:pt-32">
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-8 lg:grid-cols-2 lg:gap-16 lg:px-4 lg:py-12">
        <div className="text-white">
          <p
            className="badge-pill animate-hero-in border-orange-400/40 bg-orange-500/15 text-orange-300"
            style={{ animationDelay: "0.1s" }}
          >
            Entreprise multiservices
          </p>
          <h1
            className="animate-hero-in mt-6 text-3xl font-extrabold leading-tight sm:text-5xl"
            style={{ animationDelay: "0.25s" }}
          >
            L&apos;expertise au service de votre{" "}
            <span className="text-brand-orange">excellence</span>
          </h1>
          <p
            className="animate-hero-in mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg"
            style={{ animationDelay: "0.4s" }}
          >
            {company.slogan} Sécurité, enseignement, événementiel et services
            opérationnels pour particuliers, entreprises et institutions.
          </p>
          <div
            className="animate-hero-in mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.55s" }}
          >
            <Link href="/devis" className="btn-primary group">
              Demander un devis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Nous contacter
            </Link>
          </div>
          <div
            className="animate-hero-in mt-8 flex items-center gap-3"
            style={{ animationDelay: "0.7s" }}
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <p className="text-sm text-slate-300">
              <span className="font-semibold text-white">4.9/5</span> — Clients satisfaits
            </p>
          </div>
        </div>

        <div className="relative animate-hero-in" style={{ animationDelay: "0.35s" }}>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/30">
            <Image
              src={images.hero}
              alt="Services professionnels JN MFUMU SERVICE"
              width={700}
              height={520}
              className="h-auto w-full object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/60 to-transparent" />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-brand-orange px-5 py-4 shadow-xl shadow-orange-500/30">
            <p className="text-2xl font-extrabold text-white">5+</p>
            <p className="text-xs font-semibold text-orange-100">
              Années d&apos;expérience
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 grid w-full max-w-6xl gap-4 px-6 lg:mt-14 lg:grid-cols-4 lg:px-4">
        {heroFeatures.map((feature, index) => {
          if (feature.highlight && feature.image) {
            return (
              <Link
                key={feature.title}
                href="/a-propos"
                className="card-animated group relative h-44 overflow-hidden rounded-2xl lg:col-span-1"
              >
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-brand-blue/70" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                  <p className="text-sm font-bold">{feature.title}</p>
                  <p className="mt-1 text-xs text-slate-200">{feature.description}</p>
                </div>
              </Link>
            );
          }

          const Icon = feature.slug ? serviceIcons[feature.slug] : null;

          return (
            <article
              key={feature.title}
              className="card-animated rounded-2xl border border-white/10 bg-brand-blue/80 p-5 text-white backdrop-blur"
            >
              {Icon && (
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange/20 text-brand-orange">
                  <Icon className="h-5 w-5" />
                </div>
              )}
              <p className="text-sm font-bold">{feature.title}</p>
              <p className="mt-2 text-xs leading-6 text-slate-300">
                {feature.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
