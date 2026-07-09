import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Demande de devis | JN MFUMU SERVICE",
  description:
    "Demandez un devis personnalisé pour les services de JN MFUMU SERVICE.",
};

export default function QuotePage() {
  return (
    <main className="px-6 py-12 sm:px-10 lg:px-4">
      <div className="mx-auto w-full max-w-3xl">
        <SectionHeading
          eyebrow="Demande de devis"
          title="Obtenez une proposition adaptée"
          description="Remplissez le formulaire ci-dessous et notre équipe vous recontactera rapidement."
        />

        <article className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <QuoteForm />
        </article>
      </div>
    </main>
  );
}
