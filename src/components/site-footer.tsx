import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/logo";
import { valueIcons } from "@/lib/icons";
import { company, footerLinks, valueItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-0 border-t border-white/10 bg-brand-blue text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-4 lg:px-4">
        <div className="text-center lg:col-span-2 lg:text-left">
          <div className="flex justify-center lg:justify-start">
            <Logo size="md" />
          </div>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-300 lg:mx-0">
            {company.slogan}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 lg:flex lg:flex-wrap">
            {valueItems.map((value) => {
              const Icon = valueIcons[value.label];

              return (
                <span
                  key={value.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
                >
                  {Icon && <Icon className="h-3.5 w-3.5 text-brand-orange" />}
                  {value.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold text-white">Liens rapides</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-brand-orange"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold text-white">Contact</p>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-300 lg:justify-start">
            <Mail className="h-4 w-4 text-brand-orange" />
            {company.email}
          </p>
          <p className="mt-2 flex items-start justify-center gap-2 text-sm text-slate-300 lg:justify-start">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
            {company.address}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {company.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
