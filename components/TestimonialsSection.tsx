"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

export function TestimonialsSection() {
  const { sectionId, heading, subheading, items } = siteContent.testimonials;

  return (
    <section id={sectionId} className="bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2
          className={`text-4xl md:text-5xl font-bold text-primary text-center mb-4 ${playfair.className}`}
        >
          {heading}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          {subheading}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-muted rounded-2xl p-8 shadow-lg relative"
            >
              <Quote className="h-10 w-10 text-accent/30 mb-4" />
              <p className="text-base text-foreground leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-primary">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
