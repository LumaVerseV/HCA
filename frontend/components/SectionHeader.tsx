type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-primary-dark">{eyebrow}</p>}
      <h1 className="mt-2 text-3xl font-bold text-gray-950 sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 text-base leading-7 text-gray-600">{description}</p>}
    </div>
  );
}

