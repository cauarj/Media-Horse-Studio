type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2 pb-6">
      {eyebrow ? <span className="editorial-eyebrow">{eyebrow}</span> : null}
      <h2 className="font-serif text-2xl text-bone">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-relaxed text-editorial">
          {description}
        </p>
      ) : null}
    </div>
  );
}
