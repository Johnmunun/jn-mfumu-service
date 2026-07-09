import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/lib/site-data";
import { serviceImages } from "@/lib/site-data";
import { serviceIcons } from "@/lib/icons";

type ServiceCardProps = {
  service: ServiceItem;
  index: number;
};

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = serviceIcons[service.slug];
  const image = serviceImages[service.slug];

  return (
    <article className="card-animated group overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="relative h-44 overflow-hidden lg:h-48">
        {image && (
          <Image
            src={image}
            alt={service.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-brand-blue/90 px-3 py-2.5 text-white lg:gap-3 lg:px-4 lg:py-3">
          {Icon && <Icon className="h-4 w-4 shrink-0 text-brand-orange lg:h-5 lg:w-5" />}
          <h3 className="min-w-0 flex-1 text-xs font-semibold leading-tight line-clamp-2 lg:text-sm lg:line-clamp-none">{service.title}</h3>
          <ArrowRight className="hidden h-4 w-4 shrink-0 opacity-70 transition group-hover:translate-x-1 group-hover:opacity-100 lg:block" />
        </div>
      </div>
      <div className="p-4 lg:p-5">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gray uppercase">
          Service {String(index + 1).padStart(2, "0")}
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-600">{service.description}</p>
        <Link
          href="/devis"
          className="mt-4 inline-flex text-sm font-semibold text-brand-orange hover:text-brand-orange-dark"
        >
          Demander ce service
        </Link>
      </div>
    </article>
  );
}
