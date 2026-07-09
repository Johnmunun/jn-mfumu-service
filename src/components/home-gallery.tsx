"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { galleryIcons } from "@/lib/icons";

type GalleryItem = {
  title: string;
  image: string;
};

type HomeGalleryProps = {
  items: GalleryItem[];
};

function GalleryLabel({ title }: { title: string }) {
  const Icon: LucideIcon | undefined = galleryIcons[title];

  return (
    <p className="absolute bottom-4 left-4 flex items-center gap-2 text-sm font-semibold text-white">
      {Icon && (
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
          <Icon className="h-4 w-4" />
        </span>
      )}
      {title}
    </p>
  );
}

export function HomeGallery({ items }: HomeGalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const slide = container.children[index] as HTMLElement | undefined;
    if (!slide) return;

    slide.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveIndex(index);
  }, []);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const slides = Array.from(container.children) as HTMLElement[];
    const center = container.scrollLeft + container.clientWidth / 2;

    const closestIndex = slides.reduce((bestIndex, slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const bestSlide = slides[bestIndex];
      const bestCenter = bestSlide.offsetLeft + bestSlide.offsetWidth / 2;

      return Math.abs(slideCenter - center) < Math.abs(bestCenter - center)
        ? index
        : bestIndex;
    }, 0);

    setActiveIndex(closestIndex);
  };

  const goPrev = () => {
    scrollToIndex(Math.max(activeIndex - 1, 0));
  };

  const goNext = () => {
    scrollToIndex(Math.min(activeIndex + 1, items.length - 1));
  };

  return (
    <>
      <div className="relative md:hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <article
              key={item.title}
              className="relative h-72 w-[88vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-2xl shadow-md"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="88vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <GalleryLabel title={item.title} />
            </article>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Image précédente"
              onClick={goPrev}
              disabled={activeIndex === 0}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Image suivante"
              onClick={goNext}
              disabled={activeIndex === items.length - 1}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex gap-2">
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Aller à ${item.title}`}
                onClick={() => scrollToIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-6 bg-brand-orange"
                    : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="group relative h-56 overflow-hidden rounded-2xl lg:h-64"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
            <GalleryLabel title={item.title} />
          </article>
        ))}
      </div>
    </>
  );
}
