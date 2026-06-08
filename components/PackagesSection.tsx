"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
});

export function PackagesSection() {
  const { sectionId, heading, subheading, items } = siteContent.packages;

  const handleInquire = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id={sectionId} className="bg-muted py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2
          className={`text-4xl md:text-5xl font-bold text-primary text-center mb-4 ${playfair.className}`}
        >
          {heading}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          {subheading}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={pkg.image}
                  alt={pkg.destination}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3
                  className={`text-2xl font-semibold text-primary mb-2 ${playfair.className}`}
                >
                  {pkg.destination}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{pkg.duration}</p>
                <ul className="space-y-2 mb-6">
                  {pkg.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xl font-bold text-accent mb-4">{pkg.price}</p>
                <Button
                  onClick={handleInquire}
                  variant="outline"
                  className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full px-6 py-2 transition-all"
                >
                  {pkg.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
