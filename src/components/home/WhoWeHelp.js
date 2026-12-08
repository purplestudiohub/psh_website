import { Eyebrow } from "@/components/ui";
import { useReveal } from "@/components/useReveal";

const AUDIENCES = [
  "Beauty & Skincare Brands",
  "Small Business Owners",
  "Fashion & Lifestyle Brands",
  "Personal Brands",
  "Fitness and FMCG",
  "Coaches & Consultants",
  "E-commerce Brands",
  "Doctors & Clinics",
  "Restaurants & Cafés",
  "Real Estate Professionals",
];

function Dot() {
  return <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-purple" />;
}

export default function WhoWeHelp() {
  const ref = useReveal();
  return (
    <section id="services" ref={ref} className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 px-4 sm:px-6 lg:px-8">
        {/* Left */}
        <div className="reveal text-center">
          <Eyebrow>Who We Help</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
            We build, manage, and grow consumer brands and personal brands through strategic social media and Influencer Marketing.
          </h2>
          <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-4 text-left sm:grid-cols-2">
            {AUDIENCES.map((a) => (
              <li key={a} className="flex items-start gap-3 text-base text-ink/80">
                <Dot />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
