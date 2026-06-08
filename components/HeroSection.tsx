"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

export function HeroSection() {
  const { headline, subtext, trustSignal, primaryCta, secondaryCta, backgroundImage } =
    siteContent.hero;

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Travel destination"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-0 w-full">
        <div className="max-w-4xl md:ml-0">
          <h1
            className={`text-5xl md:text-7xl font-bold text-white mb-6 leading-tight ${playfair.className}`}
          >
            {headline}
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 leading-relaxed max-w-2xl">
            {subtext}
          </p>
          <div className="flex items-center gap-2 md:gap-4 text-white/80 text-sm md:text-base mb-10 flex-wrap">
            <span>{trustSignal}</span>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Button
              onClick={() => scrollToSection(primaryCta.href)}
              className="bg-accent hover:bg-accent/90 text-white text-lg px-10 py-6 rounded-full shadow-2xl transition-all hover:scale-105"
            >
              {primaryCta.text}
            </Button>
            <button
              onClick={() => scrollToSection(secondaryCta.href)}
              className="text-white/90 underline hover:text-accent transition-colors"
            >
              {secondaryCta.text}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
