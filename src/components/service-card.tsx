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
      <div className="relative h-48 overflow-hidden">
        {image && (
          <Image
            src={image}
            alt={service.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-brand-blue/90 px-4 py-3 text-white">
          {Icon && <Icon className="h-5 w-5 shrink-0 text-brand-orange" />}
          <h3 className="text-sm font-semibold">{service.title}</h3>
          <ArrowRight className="ml-auto h-4 w-4 opacity-70 transition group-hover:translate-x-1 group-hover:opacity-100" />
        </div>
      </div>
      <div className="p-5">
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
