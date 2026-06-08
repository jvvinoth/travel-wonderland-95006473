"use client";

import { MessageCircle, Compass, Plane } from "lucide-react";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
});

const iconMap = {
  MessageCircle,
  Compass,
  Plane,
};

export function ProcessSection() {
  const { sectionId, heading, subheading, steps } = siteContent.process;

  return (
    <section id={sectionId} className="bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2
          className={`text-4xl md:text-5xl font-bold text-primary text-center mb-4 ${playfair.className}`}
        >
          {heading}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-20 max-w-2xl mx-auto">
          {subheading}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, idx) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];
            return (
              <div key={step.number} className="relative text-center">
                {/* Connecting line for desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-muted z-0" />
                )}
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="bg-muted p-4 rounded-full inline-flex">
                        <Icon className="h-12 w-12 text-accent" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold rounded-full w-8 h-8 flex items-center justify-center">
                        {step.number}
                      </div>
                    </div>
                  </div>
                  <h3
                    className={`text-2xl font-semibold text-primary mb-4 ${playfair.className}`}
                  >
                    {step.headline}
                  </h3>
                  <p className="text-base text-foreground leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
