import type { Metadata } from "next";
import { CheckCircle2, Eye, Target } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { valueIcons } from "@/lib/icons";
import { about, valueItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "À propos | JN MFUMU SERVICE",
  description:
    "Découvrez la mission, la vision et les valeurs de JN MFUMU SERVICE.",
};

export default function AboutPage() {
  return (
    <main className="px-6 py-12 sm:px-10 lg:px-4">
      <section className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="À propos"
            title="Qui sommes-nous ?"
            description={about.who}
          />
        </div>
        <div className="flex items-center justify-center rounded-3xl bg-white p-6 shadow-sm">
          <Image
            src="/brand-sheet.png"
            alt="Identité visuelle JN MFUMU SERVICE"
            width={500}
            height={500}
            className="h-auto w-full max-w-md object-contain"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
            <Target className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Notre mission</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{about.mission}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
            <Eye className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Notre vision</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{about.vision}</p>
        </article>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <h2 className="text-2xl font-bold text-slate-900">Nos objectifs</h2>
        <ul className="mt-6 space-y-3">
          {about.objectives.map((objective) => (
            <li
              key={objective}
              className="flex items-start gap-3 text-sm leading-7 text-slate-600"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-12 w-full max-w-6xl">
        <SectionHeading eyebrow="Valeurs" title="Ce qui guide notre action" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueItems.map((value) => {
            const Icon = valueIcons[value.label];

            return (
              <article
                key={value.label}
                className="card-animated rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{value.label}</h3>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
