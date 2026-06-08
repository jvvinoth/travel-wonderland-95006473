"use client";

import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { siteContent } from "@/lib/siteContent";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

const iconMap = {
  Instagram,
  Facebook,
  Twitter,
};

export function Footer() {
  const { tagline, contact, social, copyright, legal } = siteContent.footer;

  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3
              className={`text-2xl font-bold mb-4 ${playfair.className}`}
            >
              Travel Wonderland
            </h3>
            <p className="text-white/80 mb-6">{tagline}</p>
            <div className="flex gap-4">
              {social.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap];
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-white/80">
              <div className="flex items-start gap-2">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-accent transition-colors">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a href={`tel:${contact.phone}`} className="hover:text-accent transition-colors">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>{contact.address}</span>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <div className="space-y-2 text-white/80">
              {legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
