import { MessageCircle } from "lucide-react";
import { company } from "@/lib/site-data";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${company.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter sur WhatsApp"
      className="animate-float animate-pulse-soft fixed right-4 bottom-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:bg-[#1ebe57] lg:right-5 lg:bottom-5 lg:h-14 lg:w-14"
    >
      <MessageCircle className="h-6 w-6 lg:h-7 lg:w-7" />
    </a>
  );
}
