import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { galleryIcons } from "@/lib/icons";
import { gallery } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Galerie | JN MFUMU SERVICE",
  description: "Photos de nos prestations : événements, sécurité, préceptorat et plus.",
};

export default function GalleryPage() {
  return (
    <main className="px-6 py-12 sm:px-10 lg:px-4">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Galerie"
            title="Notre galerie"
            description="Découvrez nos interventions en images : événements, sécurité, préceptorat, service traiteur et couverture médiatique."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => {
            const Icon = galleryIcons[item.title];

            return (
              <Reveal key={item.title} delay={index * 80}>
                <article className="card-animated group relative h-64 overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 flex items-center gap-2 text-sm font-semibold text-white">
                    {Icon && (
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
                        <Icon className="h-4 w-4" />
                      </span>
                    )}
                    {item.title}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </main>
  );
}
