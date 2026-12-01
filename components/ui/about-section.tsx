import logo from "@/assets/digiexcellentialogo.png";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-stone-100 px-5 py-16 font-sans text-emerald-950 antialiased sm:px-11 sm:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative flex items-center justify-center">
          <img
            src={logo.src}
            alt="Digi Excellentia Co. logo"
            width={logo.width}
            height={logo.height}
            className="h-48 w-auto object-contain sm:h-64 md:h-72"
          />
        </div>

        <div className="max-w-xl">
          <h2 className="text-balance text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-emerald-900 sm:text-4xl md:text-5xl">
            About Digi Excellentia Co.
          </h2>
          <p className="mt-4 text-base leading-[1.5] font-medium text-pretty text-emerald-900 sm:mt-5 sm:text-lg" style={{fontStyle: 'italic'}}>
            We are a digital publishing and distribution startup committed to making knowledge accessible through quality digital content.
          </p>
          <p className="mt-4 text-base leading-[1.5] font-medium text-pretty text-emerald-900 sm:text-lg">
            Our publishing approach is built on the belief that valuable knowledge should be accessible, practical and impactful. We aim to connect readers with meaningful content that supports personal growth, professional development, continuous learning and informed decision-making.
          </p>
        </div>
      </div>
    </section>
  );
}