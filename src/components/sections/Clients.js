import Image from "next/image";
import { Eyebrow, Stars } from "@/components/ui";
import { useReveal } from "@/components/useReveal";

const BRANDS = [
  { name: "SkinInspired", src: "/brand-logos/skininspired.webp" },
  { name: "Amocare", src: "/brand-logos/amocare.jpeg" },
  { name: "Denver", src: "/brand-logos/denver.jpeg" },
  { name: "Detoxie", src: "/brand-logos/detoxie.webp" },
  { name: "Doodhvale", src: "/brand-logos/doodhvale1-logo.jpeg" },
  { name: "Finnable", src: "/brand-logos/finnable.png" },
  { name: "Formula RX", src: "/brand-logos/formula-rx.png" },
  { name: "Klieo", src: "/brand-logos/klieo.jpeg" },
  { name: "Koche", src: "/brand-logos/koche.png" },
  { name: "Maharani Chai", src: "/brand-logos/maharani-chai.jpeg" },
  { name: "Mimo", src: "/brand-logos/mimo.jpeg" },
  { name: "Natible", src: "/brand-logos/natible.png" },
  { name: "ROA", src: "/brand-logos/roa.jpeg" },
  { name: "SNN Foods", src: "/brand-logos/snn-foods.jpeg" },
  { name: "Superbees", src: "/brand-logos/superbees.jpeg" },
  { name: "The Body Reserve", src: "/brand-logos/the-body-reserve.png" },
  { name: "The Tile House", src: "/brand-logos/the-tile-house.jpeg" },
  { name: "Tokyo Talkies", src: "/brand-logos/tokyo-talkies.png" },
  { name: "UpUrFit", src: "/brand-logos/upurfit.jpeg" },
  { name: "Yes Madam", src: "/brand-logos/yes-madam.png" },
  { name: "Maruti Ceramic", src: "/brand-logos/maruti-ceramic.png" },
  { name: "Nirakara Jewels", src: "/brand-logos/nirakara-jewels.jpeg" },
];
const BRAND_ROW_SIZE = Math.ceil(BRANDS.length / 2);
const BRAND_ROWS = [BRANDS.slice(0, BRAND_ROW_SIZE), BRANDS.slice(BRAND_ROW_SIZE)];

const TESTIMONIALS = [
  {
    quote:
      "Purple Studio Hub completely transformed our Instagram presence. Their strategy, creatives and reels are top-notch!",
    name: "Aaranya Skincare",
    role: "Beauty & Skincare",
    avatar: "/assets/avatar-1.png",
  },
  {
    quote:
      "Consistent, high-quality content every single month. Our engagement more than doubled within the first quarter.",
    name: "Herbal Me",
    role: "Wellness Brand",
    avatar: "/assets/avatar-2.png",
  },
  {
    quote:
      "The hook-based reels have transformed our content performance, driving impressive growth in views, reach, and engagement. We’re extremely happy with the results!",
    name: "Indus Roots",
    role: "Lifestyle Brand",
    avatar: "/assets/skincare2.png",
  },
  {
    quote:
      "A team that genuinely cares. They feel like an extension of our own marketing department.",
    name: "Littlebox Clothing",
    role: "Fashion & Lifestyle",
    avatar: "/assets/fashion.png",
  },
];

export default function Clients() {
  const brandsRef = useReveal();
  const testRef = useReveal();
  return (
    <section id="clients" aria-label="Our Clients">
      {/* Brands */}
      <section ref={brandsRef} className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Trusted by</Eyebrow>
          </div>
          <div className="reveal mt-12 space-y-5">
            {BRAND_ROWS.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="brand-marquee-viewport"
                role="group"
                aria-label={rowIndex === 0 ? "Client logos moving left to right" : "Client logos moving right to left"}
              >
                <div className={`brand-marquee-track ${rowIndex === 0 ? "brand-marquee-right" : "brand-marquee-left"}`}>
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      className={`brand-marquee-group ${copy === 1 ? "brand-marquee-duplicate" : ""}`}
                      aria-hidden={copy === 1}
                    >
                      {row.map((brand) => (
                        <div
                          key={brand.name}
                          className="brand-marquee-card flex items-center justify-center"
                        >
                          <Image
                            src={brand.src}
                            alt={`${brand.name} logo`}
                            width={240}
                            height={100}
                            className="h-24 w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testRef} className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>What Our Clients Say</Eyebrow>
            <h3 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              Don't just take our word for it
            </h3>
          </div>
          <div className="reveal mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-xl2 bg-purple-soft/40 p-7">
                <Stars />
                <blockquote className="mt-4 text-base leading-relaxed text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="relative h-11 w-11 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="44px" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-purple">{t.name}</span>
                    <span className="block text-xs text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
