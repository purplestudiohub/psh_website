import { useReveal } from "@/components/useReveal";

function Field({ label, name, placeholder, type = "text", autoComplete }) {
  return (
    <label className="block text-left text-base font-semibold text-white/90">
      {label}
      <input
        className="mt-2 w-full rounded-2xl border-2 border-white/55 bg-transparent px-4 py-3.5 text-base font-normal text-white outline-none transition-colors placeholder:italic placeholder:text-white/65 focus:border-purple-light focus:ring-2 focus:ring-purple-light/30 sm:px-5 sm:py-4"
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
    </label>
  );
}

export default function Pricing() {
  const ref = useReveal();

  function handleSubmit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const details = [
      `Name: ${values.get("fullName")}`,
      `Phone: ${values.get("phone")}`,
      `Email: ${values.get("email")}`,
      `Brand name: ${values.get("brandName")}`,
      `Instagram link: ${values.get("instagramLink")}`,
      `Enquiry: ${values.get("enquiry")}`,
    ].join("\n");
    const subject = `New enquiry from ${values.get("fullName")}`;
    window.location.href = `mailto:hello@purplestudiohub.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
  }

  return (
    <section id="pricing" ref={ref} className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="pricing-heading">
      <div id="contact" className="reveal mx-auto max-w-4xl scroll-mt-24 rounded-[1.75rem] border border-purple-dark/20 bg-gradient-to-br from-purple via-purple-dark to-[#3B0764] px-5 py-8 shadow-card sm:px-8 sm:py-10 lg:px-10">
        <h2 id="pricing-heading" className="text-center text-2xl font-extrabold tracking-[0.08em] text-white sm:text-3xl">
          GET IN TOUCH
        </h2>
        <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-purple-light" />

        <form className="mt-7 space-y-6 sm:mt-8" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <Field label="Full Name" name="fullName" placeholder="Enter your full name" autoComplete="name" />
            <Field label="Phone Number" name="phone" placeholder="Example: 9876543210" type="tel" autoComplete="tel" />
          </div>

          <Field label="Email Address" name="email" placeholder="name@example.com" type="email" autoComplete="email" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <Field
              label="Brand Name"
              name="brandName"
              placeholder="Enter your brand name"
              autoComplete="organization"
            />
            <Field
              label="Instagram Link"
              name="instagramLink"
              placeholder="https://instagram.com/yourbrand"
              type="url"
              autoComplete="url"
            />
          </div>

          <label className="block text-left text-base font-semibold text-white/90">
            Enquiry
            <textarea
              className="mt-2 min-h-28 w-full resize-y rounded-2xl border-2 border-white/55 bg-transparent px-4 py-3.5 text-base font-normal text-white outline-none transition-colors placeholder:italic placeholder:text-white/65 focus:border-purple-light focus:ring-2 focus:ring-purple-light/30 sm:px-5 sm:py-4"
              name="enquiry"
              placeholder="Tell us how we can help your brand"
              required
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-white px-6 py-3.5 text-base font-extrabold tracking-[0.08em] text-purple shadow-lg transition-colors hover:bg-purple-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-purple-dark sm:py-4 sm:text-base"
          >
            SUBMIT DETAILS
          </button>
          <p className="text-center text-xs text-white/75">
            Submitting opens your email app with these details addressed to hello@purplestudiohub.com.
          </p>
        </form>
      </div>
    </section>
  );
}
