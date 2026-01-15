/**
 * Home Page - Women's Health Clinic Landing Page
 * 
 * Design Philosophy: Organic Wellness Minimalism
 * 
 * This page combines all sections into a cohesive landing page experience:
 * - Navigation: Sticky header with responsive menu
 * - Hero Section: Asymmetric split layout with compelling headline
 * - Services Grid: 3-card grid showcasing main services
 * - Why Choose Us: Alternating text/image blocks with key differentiators
 * - Testimonials: Social proof with 5-star reviews
 * - Footer: Multi-column footer with contact and links
 * 
 * Color Palette:
 * - Primary: Soft Teal (#4DB8C4) - calming, professional
 * - Secondary: Warm Beige (#F5EFE7) - depth, warmth
 * - Accent: Soft Sage Green (#A8C9A3) - growth, renewal
 * - Background: Off-white (#FAFAF8) - reduces eye strain
 * - Text: Deep Charcoal (#2C3E50) - readable, professional
 * 
 * Typography:
 * - Display: Lora (serif) - elegant, warm
 * - Body: Montserrat (sans-serif) - clean, modern
 */

import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import WaveDivider from "@/components/WaveDivider";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Wave Divider */}
      <WaveDivider topColor="#FAFAF8" bottomColor="#F5EFE7" />

      {/* Services Grid */}
      <ServicesGrid />

      {/* Wave Divider */}
      <WaveDivider topColor="#FFFFFF" bottomColor="#F5EFE7" flip={true} />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Wave Divider */}
      <WaveDivider topColor="#F5EFE7" bottomColor="#FFFFFF" />

      {/* Testimonials */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </div>
  );
}
