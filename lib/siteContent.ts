export const siteContent = {
  metadata: {
    title: "Travel Wonderland - Your Journey, Expertly Crafted",
    description:
      "We handle every detail of your trip—from flights and hotels to activities and transfers—so you can focus entirely on the experience, not the planning.",
  },
  header: {
    logo: "Travel Wonderland",
    navigation: [
      { label: "Packages", href: "#packages" },
      { label: "How It Works", href: "#process" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    ctaButton: {
      text: "Plan Your Journey",
      href: "#contact",
    },
  },
  hero: {
    headline: "Your journey, expertly crafted. Your time, completely yours.",
    subtext:
      "We handle every detail of your trip—from flights and hotels to activities and transfers—so you can focus entirely on the experience, not the planning.",
    trustSignal: "15+ years curating unforgettable journeys  •  2,400+ happy travelers",
    primaryCta: {
      text: "Plan Your Journey",
      href: "#contact",
    },
    secondaryCta: {
      text: "Browse packages →",
      href: "#packages",
    },
    backgroundImage: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop",
  },
  packages: {
    sectionId: "packages",
    heading: "Curated Destinations",
    subheading:
      "Pre-designed itineraries with accommodations, activities, and transfers included.",
    items: [
      {
        id: "santorini",
        destination: "Santorini, Greece",
        duration: "7 days / 6 nights",
        image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=2070&auto=format&fit=crop",
        highlights: [
          "Luxury caldera-view suite",
          "Private sunset catamaran cruise",
          "Wine tasting in Oia",
          "All transfers included",
        ],
        price: "From $3,200 per person",
        cta: "Inquire Now",
      },
      {
        id: "kyoto",
        destination: "Kyoto, Japan",
        duration: "8 days / 7 nights",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
        highlights: [
          "Traditional ryokan stay",
          "Private tea ceremony",
          "Arashiyama bamboo forest tour",
          "Bullet train passes",
        ],
        price: "From $4,100 per person",
        cta: "Inquire Now",
      },
      {
        id: "amalfi",
        destination: "Amalfi Coast, Italy",
        duration: "6 days / 5 nights",
        image: "https://images.unsplash.com/photo-1534445867742-43195f401b6c?q=80&w=2069&auto=format&fit=crop",
        highlights: [
          "Boutique hotel in Positano",
          "Private boat to Capri",
          "Cooking class in Ravello",
          "Luxury car transfers",
        ],
        price: "From $3,800 per person",
        cta: "Inquire Now",
      },
      {
        id: "patagonia",
        destination: "Patagonia, Argentina",
        duration: "10 days / 9 nights",
        image: "https://images.unsplash.com/photo-1612543896020-ded6bd4a4d5e?q=80&w=2070&auto=format&fit=crop",
        highlights: [
          "Eco-lodge accommodations",
          "Glacier trekking expedition",
          "Wildlife spotting tours",
          "Domestic flights included",
        ],
        price: "From $5,200 per person",
        cta: "Inquire Now",
      },
      {
        id: "marrakech",
        destination: "Marrakech, Morocco",
        duration: "6 days / 5 nights",
        image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=2073&auto=format&fit=crop",
        highlights: [
          "Luxury riad in the Medina",
          "Sahara desert overnight",
          "Private guided souks tour",
          "Hammam spa experience",
        ],
        price: "From $2,400 per person",
        cta: "Inquire Now",
      },
      {
        id: "bali",
        destination: "Bali, Indonesia",
        duration: "9 days / 8 nights",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop",
        highlights: [
          "Beachfront villa with pool",
          "Ubud cultural immersion",
          "Snorkeling in Nusa Penida",
          "Daily breakfast & transfers",
        ],
        price: "From $2,900 per person",
        cta: "Inquire Now",
      },
    ],
  },
  process: {
    sectionId: "process",
    heading: "From first chat to wheels up, we've got you",
    subheading: "Three simple steps to your perfectly planned getaway.",
    steps: [
      {
        number: "01",
        icon: "MessageCircle",
        headline: "Tell us what you're dreaming of",
        body: "Share your destination ideas, travel dates, budget, and any must-haves. We listen first, then start crafting.",
      },
      {
        number: "02",
        icon: "Compass",
        headline: "We design your perfect itinerary",
        body: "Our travel experts build a detailed plan with vetted accommodations, activities, and logistics—all tailored to you.",
      },
      {
        number: "03",
        icon: "Plane",
        headline: "You travel, worry-free",
        body: "We handle all bookings, confirmations, and 24/7 support during your trip. You just show up and enjoy.",
      },
    ],
  },
  whyUs: {
    sectionId: "why-us",
    heading: "Why Travel Wonderland",
    subheading: "We're not a booking site. We're your personal travel design studio.",
    differentiators: [
      {
        icon: "Users",
        headline: "Expert Human Curators",
        body: "Every itinerary is hand-crafted by seasoned travel designers who've been there themselves.",
      },
      {
        icon: "Shield",
        headline: "Trusted Partners Worldwide",
        body: "We work with vetted hotels, guides, and operators to ensure quality at every touchpoint.",
      },
      {
        icon: "Clock",
        headline: "Save 20+ Hours of Planning",
        body: "No more browser tabs, review rabbit holes, or decision fatigue. We do the research for you.",
      },
      {
        icon: "Heart",
        headline: "Tailored to Your Style",
        body: "Adventure seeker or luxury lounger? Solo or family? We adapt every detail to fit your travel personality.",
      },
    ],
  },
  testimonials: {
    sectionId: "testimonials",
    heading: "What Our Travelers Say",
    subheading: "Real stories from real adventures.",
    items: [
      {
        quote:
          "Travel Wonderland turned our dream honeymoon into reality. Every detail was perfect—from the overwater villa in Bali to the private temple tour. We didn't lift a finger, just soaked it all in.",
        author: "Emma & Jake",
        location: "San Francisco, CA",
        image: "https://images.unsplash.com/photo-1606663889134-b1dedb5ed8b7?q=80&w=300&auto=format&fit=crop",
      },
      {
        quote:
          "As a busy executive, I don't have time to plan trips. Travel Wonderland handled everything for my family's Japan adventure. Best vacation we've ever taken.",
        author: "Michael Chen",
        location: "New York, NY",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      },
      {
        quote:
          "I've used travel agents before, but this was different. They really listened and created an itinerary that felt like it was made just for me. Can't wait to book our next adventure!",
        author: "Sarah Martinez",
        location: "Austin, TX",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
      },
    ],
  },
  contact: {
    sectionId: "contact",
    heading: "Ready to Start Planning?",
    subheading: "Reach out on WhatsApp for instant responses, or fill out the form below and we'll be in touch within 24 hours.",
    whatsapp: {
      number: "+1-555-TRAVEL-1",
      displayNumber: "+1 (555) 872-8351",
      message: "Hi! I'd like to start planning my trip.",
    },
    form: {
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      phonePlaceholder: "Phone number (optional)",
      destinationPlaceholder: "Where do you want to go?",
      messagePlaceholder: "Tell us about your dream trip (dates, budget, travel style, etc.)",
      submitButton: "Send Inquiry",
    },
  },
  footer: {
    tagline: "Your journey, expertly crafted.",
    contact: {
      email: "hello@travelwonderland.com",
      phone: "+1 (555) 872-8351",
      address: "123 Wanderlust Ave, Suite 400, Miami, FL 33139",
    },
    social: [
      { platform: "Instagram", url: "https://instagram.com/travelwonderland", icon: "Instagram" },
      { platform: "Facebook", url: "https://facebook.com/travelwonderland", icon: "Facebook" },
      { platform: "Twitter", url: "https://twitter.com/travelwonderland", icon: "Twitter" },
    ],
    copyright: "© 2024 Travel Wonderland. All rights reserved.",
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
} as const;
