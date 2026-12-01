'use client';

import LogoIcon from '@/assets/logo-icon';
import planPromptTeach from '@/assets/floating_card/plan_prompt_teach.png';
import readerBg from '@/assets/reader_1.jpg';
import { DropdownDisclosure } from '@/components/dropdown-disclosure';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { useState } from 'react';

interface NavLink {
  label: string;
  href: string;
}

interface Hero21Props {
  brandName?: string;
  navLinks?: NavLink[];
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  languageLabel?: string;
  loginLabel?: string;
  loginHref?: string;
  previewLabel?: string;
  trustLabelLine1?: string;
  trustLabelLine2?: string;
  backgroundImage?: string;
  previewImage?: string;
}

const navLinksDefault: NavLink[] = [
  { label: 'Our Story', href: '#about' },
  { label: 'Our Products', href: '#products' },
  { label: 'Connect', href: '#contact' },
];



const sectionVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.08 },
  },
};



const navWrapVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const navItemVariants: Variants = {
  hidden: { opacity: 0, y: -16, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.55, bounce: 0.2 },
  },
};



const bgVariants: Variants = {
  hidden: { opacity: 0, scale: 1.1, filter: 'blur(24px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
  },
};



const glowVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: {
    opacity: [0, 0.55, 0.35],
    scale: [0.4, 1.15, 1],
    transition: { duration: 1.8, ease: 'easeOut', times: [0, 0.6, 1] },
  },
};


const descVariants: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.8, bounce: 0 },
  },
};



const cardVariants: Variants = {
  hidden: { opacity: 0, x: -40, rotate: -6, filter: 'blur(14px)' },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 1.1, bounce: 0.22 },
  },
};



function DropCharsLine({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span
      className={`block overflow-visible ${className ?? ''}`}
      variants={descVariants}
    >
      {text}
    </motion.span>
  );
}




function FloatingCard({
  previewImage,
  previewLabel,
  variants: v,
}: {
  previewImage: string;
  previewLabel: string;
  variants: Variants;
}) {
  return (
    <motion.a
      href="https://payhip.com/DigiExcellentiaCo"
      variants={v}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' }}
      className="group relative z-20 mx-5 mb-6 w-[200px] rounded-md p-1.5 shadow-[0_20px_50px_rgba(6,78,59,0.22),inset_0_0_0_1px_rgba(255,255,255,0.18)] backdrop-blur-md transition-[background-color,box-shadow] duration-300 ease-out hover:shadow-[0_28px_60px_rgba(6,78,59,0.32),inset_0_0_0_1px_rgba(255,255,255,0.26)] active:scale-[0.96] sm:absolute sm:bottom-8 sm:left-11 sm:mb-0 sm:w-[220px] lg:left-14"
      style={{
        background:
          'color-mix(in oklab, var(--color-emerald-950) 90%, transparent)',
      }}
    >
      <img
        src={previewImage}
        alt=""
        className="h-[6.2rem] w-full rounded-sm object-cover object-center shadow-[0_0_0_1px_rgba(255,255,255,0.1)]"
      />
      <span className="mt-2 flex min-h-7 items-center justify-between gap-3 px-1 text-sm font-normal text-white">
        {previewLabel}
        <ArrowRight className="size-4 -rotate-45 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.a>
  );
}





export default function Hero21({
  brandName = 'Digi Excellentia Co.',
  navLinks = navLinksDefault,
  headingLine1 = 'Committed to making knowledge accessible through quality digital content.',
  description = "We create, publish and distribute ebooks, practical guides and digital learning resources designed to educate, inspire and empower readers worldwide.",
  loginLabel = 'Our Stores',
  previewLabel = 'Plan, Prompt, Teach Handbook',
  trustLabelLine1 = 'Trusted by Educators, Entrepreneurs,',
  trustLabelLine2 = 'Knowledge Seekers and Lifelong Learners',
  backgroundImage = readerBg.src,
  previewImage = planPromptTeach.src,
}: Hero21Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <section className="relative isolate min-h-svh overflow-hidden bg-stone-100 font-sans text-emerald-950 antialiased">
      <motion.div
        className="relative flex min-h-svh w-full flex-col overflow-hidden px-5 py-4 sm:px-11 lg:px-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
      >

        <motion.img
          variants={bgVariants}
          src={backgroundImage}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_20%] sm:object-[center_30%]"
        />


        <motion.div
          variants={glowVariants}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 h-[70vmin] w-[70vmin] rounded-full bg-emerald-400/30 blur-[80px]"
        />

        <motion.nav
          variants={navWrapVariants}
          className="relative z-20 flex min-h-10 w-full items-center justify-between"
        >
          <motion.a
            variants={navItemVariants}
            href="#"
            className="inline-flex min-h-10 min-w-0 items-center gap-2 text-base leading-none font-medium tracking-[-0.035em] text-emerald-950 transition-[opacity,transform] duration-200 ease-out hover:opacity-80 active:scale-[0.96] sm:text-lg"
          >
            <LogoIcon className="h-9 w-9 shrink-0 text-emerald-900/20 sm:h-10 sm:w-10" />
            <span className="truncate">{brandName}</span>
          </motion.a>

          <div className="hidden items-center gap-[3.1rem] lg:flex">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                variants={navItemVariants}
                href={link.href}
                className="inline-flex min-h-10 items-center text-sm font-medium text-emerald-950/90 transition-[opacity,transform] duration-200 ease-out hover:opacity-90 active:scale-[0.96]"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden min-h-10 lg:flex">
              <div className={isMenuOpen ? 'absolute right-0 top-0' : 'absolute right-0 top-1/2 -translate-y-1/2'}>
                <DropdownDisclosure
                  label={loginLabel}
                  isOpen={isMenuOpen}
                  onOpenChange={setIsMenuOpen}
                />
              </div>
            </div>
            <button
              type="button"
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMobileOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-sm text-emerald-950 transition-opacity hover:opacity-80 active:scale-[0.96] lg:hidden"
            >
              {isMobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-x-7 top-16 z-30 flex flex-col gap-1 rounded-md border border-emerald-950/10 bg-stone-100/95 p-4 shadow-lg backdrop-blur-md sm:inset-x-11 lg:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="inline-flex min-h-10 items-center rounded-sm px-2 text-sm font-medium text-emerald-950/90 transition-colors hover:bg-emerald-950/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex justify-center border-t border-emerald-950/10 pt-3">
                <DropdownDisclosure
                  label={loginLabel}
                  isOpen={isMenuOpen}
                  onOpenChange={setIsMenuOpen}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>


        <div className="relative z-10 flex flex-1 flex-col justify-center py-6 sm:py-12 lg:pb-32 lg:pt-10">
          <div className="max-w-5xl">

            <h1 className="max-w-2xl text-balance text-5xl leading-[1.05] font-normal tracking-[-0.02em] text-emerald-900 sm:text-6xl md:text-6xl lg:text-4xl xl:text-5xl">
              <DropCharsLine text={headingLine1} />
            </h1>

            <motion.p
              variants={descVariants}
              className="mt-4 max-w-2xl text-xl leading-[1.4] font-medium text-pretty text-emerald-950 sm:mt-5 sm:text-2xl lg:text-lg"
            >
              {description}
            </motion.p>
          </div>
        </div>


        <FloatingCard
          previewImage={previewImage}
          previewLabel={previewLabel}
          variants={cardVariants}
        />
      </motion.div>
    </section>
  );
}
