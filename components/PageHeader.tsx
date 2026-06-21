import { SectionLabel } from "./ui";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <div className="hero-gradient">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <SectionLabel className="bg-white/10 text-white ring-1 ring-white/20">
          {eyebrow}
        </SectionLabel>
        <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
