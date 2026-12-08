import { Eyebrow } from "@/components/ui";
import { useReveal } from "@/components/useReveal";

export default function SectionHeading({ id, eyebrow, title, subtitle }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-ink to-ink-2 py-14 sm:py-16"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-purple/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-purple/10 blur-3xl" />
      <div className="reveal mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-light sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
