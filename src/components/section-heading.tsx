type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "dark",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "";
  const titleColor = theme === "light" ? "text-white" : "text-brand-blue";
  const descriptionColor =
    theme === "light" ? "text-slate-200" : "text-brand-gray";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <p className="badge-pill">{eyebrow}</p>
      <h2 className={`mt-3 text-xl font-bold sm:mt-4 sm:text-2xl lg:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-2 text-sm leading-7 sm:mt-3 sm:text-base sm:leading-8 ${descriptionColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
