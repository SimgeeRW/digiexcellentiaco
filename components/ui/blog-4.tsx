"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bookmark,
  Heart,
  type LucideIcon,
  UserRound,
  UsersRound,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Blog4Accent = "violet" | "green" | "blue";

export interface Blog5Article {
  category: string;
  readTime: string;
  title: string;
  href?: string;
  accent: Blog4Accent;
  imageSrc: string;
  imageAlt: string;
  icon?: LucideIcon;
}

export interface Blog4Data {
  badge: string;
  heading: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  articles: Blog5Article[];
  activeSlide?: number;
  slideCount?: number;
}

export interface Blog4Props {
  data?: Blog4Data;
  className?: string;
  renderViewAllLink?: (props: {
    href: string;
    children: ReactNode;
  }) => ReactNode;
  renderArticleLink?: (props: {
    href: string;
    children: ReactNode;
  }) => ReactNode;
}

const accentClasses: Record<
  Blog4Accent,
  {
    dot: string;
    iconTile: string;
    icon: string;
    cta: string;
    ctaText: string;
  }
> = {
  violet: {
    dot: "bg-violet-500",
    iconTile: "bg-violet-100 dark:bg-violet-500/20",
    icon: "text-violet-700 dark:text-violet-300",
    cta: "bg-violet-50 hover:bg-violet-100 dark:bg-violet-500/10 dark:hover:bg-violet-500/20",
    ctaText: "text-violet-700 dark:text-violet-300",
  },
  green: {
    dot: "bg-green-500",
    iconTile: "bg-green-100 dark:bg-green-500/20",
    icon: "text-green-700 dark:text-green-300",
    cta: "bg-green-50 hover:bg-green-100 dark:bg-green-500/10 dark:hover:bg-green-500/20",
    ctaText: "text-green-700 dark:text-green-300",
  },
  blue: {
    dot: "bg-blue-500",
    iconTile: "bg-blue-100 dark:bg-blue-500/20",
    icon: "text-blue-700 dark:text-blue-300",
    cta: "bg-blue-50 hover:bg-blue-100 dark:bg-blue-500/10 dark:hover:bg-blue-500/20",
    ctaText: "text-blue-700 dark:text-blue-300",
  },
};

const defaultBlog4Data: Blog4Data = {
  badge: "RESOURCES",
  heading: "Design systems and\nfrontend engineering",
  description:
    "Guides, patterns, and practical insights for building scalable modern interfaces.",
  viewAllLabel: "Browse all posts",
  viewAllHref: "#",
  activeSlide: 0,
  slideCount: 3,
  articles: [
    {
      category: "Design Systems",
      readTime: "7 min read",
      title: "How semantic color tokens make large UI systems easier to scale",
      href: "#",
      accent: "violet",
      imageSrc:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      icon: UsersRound,
      imageAlt: "Developer workspace with monitor and keyboard",
    },
    {
      category: "Frontend",
      readTime: "5 min read",
      title: "Building cleaner dashboards with spacing, hierarchy, and motion",
      href: "#",
      accent: "green",
      imageSrc:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
      icon: Heart,
      imageAlt: "Modern UI dashboard on laptop screen",
    },
    {
      category: "Performance",
      readTime: "6 min read",
      title: "Simple ways to improve perceived performance in React apps",
      href: "#",
      accent: "blue",
      imageSrc:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      icon: UserRound,
      imageAlt: "Code editor open on a desktop setup",
    },
  ],
};

export default function Blog4({
  data = defaultBlog4Data,
  className,
  renderArticleLink,
}: Blog4Props) {
  const [showShops, setShowShops] = useState(false);

  return (
    <section id="products" className={cn("bg-muted/30 w-full py-8", className)}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <h2 className="mt-8 max-w-2xl text-4xl leading-tight font-semibold tracking-tight whitespace-pre-line text-amber-50 sm:text-5xl md:text-6xl">
            {data.heading}
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-amber-50/80">
            {data.description}
          </p>

          <div className="mt-8 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setShowShops((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full bg-yellow-500 px-6 py-2.5 text-sm font-semibold text-emerald-950 shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              View all products
              <ArrowRight className="size-4" />
            </button>

            {showShops && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-6 flex flex-wrap items-center justify-center gap-3"
              >
                <a
                  href="https://payhip.com/DigiExcellentiaCo"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-50/30 bg-amber-50/10 px-5 py-2 text-sm font-semibold text-amber-50 backdrop-blur-sm transition-colors hover:bg-amber-50/20"
                >
                  Shop on Payhip
                  <ArrowRight className="size-4" />
                </a>
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-amber-50/20 bg-amber-50/5 px-5 py-2 text-sm font-semibold text-amber-50/60 backdrop-blur-sm"
                >
                  Shop on Selar
                  <span className="rounded-full border border-amber-50/30 px-2 py-0.5 text-xs font-semibold text-amber-50/80">
                    Coming soon
                  </span>
                </span>
              </motion.div>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {data.articles.map((article) => (
            <Blog5ArticleCard
              key={`${article.category}-${article.title}`}
              article={article}
              renderArticleLink={renderArticleLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog5ArticleCard({
  article,
  renderArticleLink,
}: {
  article: Blog5Article;
  renderArticleLink?: Blog4Props["renderArticleLink"];
}) {
  const accent = accentClasses[article.accent];

  const card = (
    <Card className="group border-border bg-card flex h-full flex-col overflow-hidden rounded-2xl pt-0 pb-4 shadow-sm transition-all hover:shadow-md">
      <div className="relative aspect-square overflow-hidden sm:aspect-square dark:mask-b-from-50%">
        <img
          src={article.imageSrc}
          alt={article.imageAlt}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        <div className="bg-background/90 text-foreground hover:bg-background absolute top-4 right-4 flex size-10 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition-colors">
          <Bookmark className="size-5" strokeWidth={1.7} />
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <div className="text-muted-foreground flex items-center gap-2 text-sm">
            <span className={cn("size-2 rounded-full", accent.dot)} />
            <span className="font-medium">{article.category}</span>
          </div>
          <span className="text-muted-foreground shrink-0 text-sm">
            {article.readTime}
          </span>
        </div>

        <h3 className="text-foreground mt-2 mb-2 text-lg font-semibold tracking-tight">
          {article.title}
        </h3>

        <div className="mt-auto">
          <motion.span
            className="inline-flex items-center gap-1 rounded-full bg-yellow-500 px-4 py-1.5 text-sm font-semibold text-emerald-950 shadow-sm"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.1 }}
          >
            Buy now
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </motion.span>
        </div>
      </CardContent>
    </Card>
  );

  if (renderArticleLink && article.href) {
    return renderArticleLink({ href: article.href, children: card });
  }

  if (article.href) {
    return (
      <a
        href={article.href}
        className="focus-visible:ring-ring block rounded-2xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        {card}
      </a>
    );
  }

  return card;
}
