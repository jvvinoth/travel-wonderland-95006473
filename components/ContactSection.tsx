"use client";

import { useState } from "react";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteContent } from "@/lib/siteContent";

export function ContactSection() {
  const { sectionId, heading, subheading, whatsapp, form } = siteContent.contact;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We'll be in touch within 24 hours.");
    setFormData({ name: "", email: "", phone: "", destination: "", message: "" });
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/${whatsapp.number.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsapp.message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id={sectionId} className="bg-muted py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2
          className="text-4xl md:text-5xl font-bold text-primary text-center mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {heading}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          {subheading}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* WhatsApp Priority */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="h-8 w-8 text-accent" />
                <h3 className="text-2xl font-semibold text-primary">
                  WhatsApp Us
                </h3>
              </div>
              <p className="text-foreground mb-6">
                Get instant responses to your travel questions. We're here to help!
              </p>
              <Button
                onClick={handleWhatsApp}
                className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full py-6 text-lg transition-all"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </Button>
              <p className="text-center text-sm text-muted-foreground mt-4">
                {whatsapp.displayNumber}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-accent" />
                <div>
                  <p className="font-semibold text-primary">Email</p>
                  <p className="text-sm text-foreground">{siteContent.footer.contact.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-accent" />
                <div>
                  <p className="font-semibold text-primary">Phone</p>
                  <p className="text-sm text-foreground">{siteContent.footer.contact.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-primary mb-6">
              Send Us an Inquiry
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                placeholder={form.namePlaceholder}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="rounded-lg"
              />
              <Input
                type="email"
                placeholder={form.emailPlaceholder}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="rounded-lg"
              />
              <Input
                type="tel"
                placeholder={form.phonePlaceholder}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="rounded-lg"
              />
              <Input
                type="text"
                placeholder={form.destinationPlaceholder}
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                required
                className="rounded-lg"
              />
              <Textarea
                placeholder={form.messagePlaceholder}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="rounded-lg min-h-[150px]"
              />
              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white rounded-full py-6 text-lg transition-all"
              >
                {form.submitButton}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
