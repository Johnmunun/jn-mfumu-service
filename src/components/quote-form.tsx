"use client";

import {
  Briefcase,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site-data";

function Field({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
      {children}
    </div>
  );
}

export function QuoteForm() {
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <Field icon={User}>
        <input
          required
          type="text"
          name="name"
          placeholder="Nom complet"
          className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-11 text-sm outline-none ring-orange-400 transition focus:ring-2"
        />
      </Field>
      <Field icon={Phone}>
        <input
          required
          type="tel"
          name="phone"
          placeholder="Téléphone"
          className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-11 text-sm outline-none ring-orange-400 transition focus:ring-2"
        />
      </Field>
      <Field icon={Mail}>
        <input
          required
          type="email"
          name="email"
          placeholder="Email"
          className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-11 text-sm outline-none ring-orange-400 transition focus:ring-2"
        />
      </Field>
      <Field icon={Briefcase}>
        <select
          required
          name="service"
          defaultValue=""
          className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-11 text-sm outline-none ring-orange-400 transition focus:ring-2"
        >
          <option value="" disabled>
            Service souhaité
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
        </select>
      </Field>
      <div className="relative">
        <MessageSquare className="pointer-events-none absolute top-4 left-4 h-4 w-4 text-slate-400" />
        <textarea
          required
          name="message"
          placeholder="Message"
          rows={5}
          className="w-full rounded-xl border border-slate-300 py-3 pr-4 pl-11 text-sm outline-none ring-orange-400 transition focus:ring-2"
        />
      </div>
      <button
        type="submit"
        className="btn-primary mt-6 w-full justify-center"
      >
        <Send className="h-4 w-4" />
        Envoyer la demande
      </button>
    </form>
  );
}
