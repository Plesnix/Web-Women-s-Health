/**
 * Footer - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - Dark background for contrast
 * - Multi-column layout with contact, links, and social icons
 * - Responsive stacking on mobile
 * - Professional, clean design
 */

import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8">
          {/* Column 1: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold font-sans mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="tel:+441273569059"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone size={18} />
                <span>01273 569059</span>
              </a>
              <a
                href="mailto:enquiries@clinic.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail size={18} />
                <span>enquiries@clinic.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Crown House, 27 Old Gloucester Street, London, WC1N 3AX</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold font-sans mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-primary transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Additional Links */}
          <div>
            <h3 className="text-lg font-semibold font-sans mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className="text-lg font-semibold font-sans mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-primary/20 hover:bg-primary rounded-lg transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/20 hover:bg-primary rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/20 hover:bg-primary rounded-lg transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary/10 rounded-xl p-6 md:p-8 mb-8 text-center">
          <h3 className="text-2xl font-semibold font-sans mb-4">
            Ready to Take Control of Your Health?
          </h3>
          <button className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:translate-y-[-2px] transition-all duration-300">
            Book Your Consultation
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 font-sans">
            © 2024 Women's Health Clinic. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
