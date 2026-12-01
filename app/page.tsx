import Hero21 from "@/components/ui/hero-21";
import AboutSection from "@/components/ui/about-section";
import Blog4, { type Blog4Data } from "@/components/ui/blog-4";
import ContactSolutionForm from "@/components/ui/contact-4";

import planPromptTeach from "@/assets/floating_card/plan_prompt_teach.png";
// Uncomment these imports when you add more products back.
// import reader1 from "@/assets/reader_1.jpg";
// import reader2 from "@/assets/reader_2.jpg";
// import reader3 from "@/assets/reader_3.jpg";

const productsData: Blog4Data = {
  badge: "OUR PRODUCTS",
  heading: "Quality digital\ncontent for everyone",
  description:
    "Explore our range of ebooks, guides and digital learning resources designed to educate, inspire and empower.",
  viewAllLabel: "Browse all products",
  viewAllHref: "https://payhip.com/DigiExcellentiaCo",
  activeSlide: 0,
  slideCount: 3,
  articles: [
    {
      category: "Handbook",
      readTime: "Guide",
      title: "Plan, Prompt, Teach Handbook",
      href: "https://payhip.com/DigiExcellentiaCo",
      accent: "green",
      imageSrc: planPromptTeach.src,
      imageAlt: "Plan, Prompt, Teach Handbook cover",
    },
    // Add more products by uncommenting the imports above and these entries.
    // {
    //   category: "Bundle",
    //   readTime: "Ebooks",
    //   title: "Digital Learning Bundle",
    //   href: "#",
    //   accent: "green",
    //   imageSrc: reader1.src,
    //   imageAlt: "Digital learning bundle",
    // },
    // {
    //   category: "Playbooks",
    //   readTime: "Guides",
    //   title: "Entrepreneur Playbooks",
    //   href: "#",
    //   accent: "green",
    //   imageSrc: reader2.src,
    //   imageAlt: "Entrepreneur playbooks",
    // },
    // {
    //   category: "Series",
    //   readTime: "Reads",
    //   title: "Lifelong Learning Series",
    //   href: "#",
    //   accent: "green",
    //   imageSrc: reader3.src,
    //   imageAlt: "Lifelong learning series",
    // },
  ],
};

export default function Page() {
  return (
    <>
      <Hero21 />
      <AboutSection />
      <Blog4 data={productsData} className="bg-emerald-950" />
      <ContactSolutionForm
        badge="Let's Connect"
        headline="Have a question?"
        headlineAccent="Get in touch"
        subheadline="Reach out to the DigiExcellentia team. We'd love to hear from you."
        ctaLabel="Send Message"
      />
    </>
  );
}