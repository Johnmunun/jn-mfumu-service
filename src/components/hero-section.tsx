import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { serviceIcons } from "@/lib/icons";
import { company, heroFeatures, images } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue via-[#0f2238] to-brand-blue-light pb-28 pt-24 max-lg:px-4 sm:pt-28 lg:pb-36 lg:pt-32">
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2 lg:gap-16 lg:px-4 lg:py-12">
        <div className="text-center text-white lg:text-left">
          <p
            className="badge-pill animate-hero-in mx-auto border-orange-400/40 bg-orange-500/15 text-orange-300 lg:mx-0"
            style={{ animationDelay: "0.1s" }}
          >
            Entreprise multiservices
          </p>
          <h1
            className="animate-hero-in mt-5 text-[1.65rem] font-extrabold leading-tight sm:text-3xl lg:mt-6 lg:text-5xl"
            style={{ animationDelay: "0.25s" }}
          >
            L&apos;expertise au service de votre{" "}
            <span className="text-brand-orange">excellence</span>
          </h1>
          <p
            className="animate-hero-in mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8 lg:mx-0 lg:mt-6 lg:text-lg"
            style={{ animationDelay: "0.4s" }}
          >
            {company.slogan} Sécurité, enseignement, événementiel et services
            opérationnels pour particuliers, entreprises et institutions.
          </p>
          <div
            className="animate-hero-in mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
            style={{ animationDelay: "0.55s" }}
          >
            <Link href="/devis" className="btn-primary group w-full justify-center sm:w-auto">
              Demander un devis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-outline-light w-full justify-center sm:w-auto">
              Nous contacter
            </Link>
          </div>
          <div
            className="animate-hero-in mt-6 flex flex-col items-center gap-2 sm:mt-8 sm:flex-row sm:gap-3 lg:items-start"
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
          <div className="absolute bottom-3 left-3 rounded-xl bg-brand-orange px-4 py-3 shadow-xl shadow-orange-500/30 sm:bottom-4 sm:left-4 sm:rounded-2xl sm:px-5 sm:py-4 lg:-bottom-4 lg:-left-4">
            <p className="text-xl font-extrabold text-white sm:text-2xl">5+</p>
            <p className="text-xs font-semibold text-orange-100">
              Années d&apos;expérience
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-8 grid w-full max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:mt-14 lg:grid-cols-4 lg:px-4">
        {heroFeatures.map((feature, index) => {
          if (feature.highlight && feature.image) {
            return (
              <Link
                key={feature.title}
                href="/a-propos"
                className="card-animated group relative col-span-2 h-36 overflow-hidden rounded-2xl sm:h-40 lg:col-span-1 lg:h-44"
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
              className="card-animated rounded-2xl border border-white/10 bg-brand-blue/80 p-4 text-white backdrop-blur lg:p-5"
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
