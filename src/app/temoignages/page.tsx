import type { Metadata } from "next";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { testimonialNameColors, testimonials } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Témoignages | JN MFUMU SERVICE",
  description: "Avis et témoignages de clients satisfaits de JN MFUMU SERVICE.",
};

export default function TestimonialsPage() {
  return (
    <main className="px-6 py-12 sm:px-10 lg:px-4">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Témoignages"
          title="Avis de nos clients"
          description="La satisfaction de nos clients confirme notre engagement envers l'excellence et la confiance."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
              <article
                key={item.name}
                className="card-animated rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <Quote className="mb-4 h-8 w-8 text-orange-200" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star
                    key={`${item.name}-${index}`}
                    className="h-4 w-4 fill-brand-orange text-brand-orange"
                  />
                ))}
              </div>
              <p className="text-sm leading-7 text-slate-600">"{item.text}"</p>
              <p
                className={`mt-4 text-sm font-semibold ${testimonialNameColors[item.nameColor]}`}
              >
                {item.name}
              </p>
              <p className="text-xs text-slate-500">{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
