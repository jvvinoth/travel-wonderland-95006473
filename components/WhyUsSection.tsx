"use client";

import { Users, Shield, Clock, Heart } from "lucide-react";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
});

const iconMap = {
  Users,
  Shield,
  Clock,
  Heart,
};

export function WhyUsSection() {
  const { sectionId, heading, subheading, differentiators } = siteContent.whyUs;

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {differentiators.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-full flex-shrink-0">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h3
                      className={`text-2xl font-semibold text-primary mb-3 ${playfair.className}`}
                    >
                      {item.headline}
                    </h3>
                    <p className="text-base text-foreground leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
