"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { logo, navigation, ctaButton } = siteContent.header;

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className={`text-2xl font-bold text-primary ${playfair.className}`}
          >
            {logo}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-sm font-medium tracking-wide text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <Button
            onClick={() => scrollToSection(ctaButton.href)}
            className="hidden md:inline-flex bg-accent hover:bg-accent/90 text-white rounded-full px-6 py-3 transition-all"
          >
            {ctaButton.text}
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              onClick={() => scrollToSection(ctaButton.href)}
              className="bg-accent hover:bg-accent/90 text-white rounded-full px-4 py-2 text-sm"
            >
              {ctaButton.text}
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col gap-6 mt-8">
                  {navigation.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => scrollToSection(link.href)}
                      className="text-lg font-medium text-foreground hover:text-primary transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
