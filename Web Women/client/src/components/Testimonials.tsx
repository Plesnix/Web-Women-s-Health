/**
 * Testimonials Section - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - 3 review cards with 5-star ratings
 * - Floating card effect with subtle shadows
 * - Warm, welcoming design
 * - Smooth animations on scroll
 */

import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah M.",
    text: "I had seen my GP several times about my menopausal symptoms, being offered anti-depressants which didn't work. I was offered HRT at the Women's Hormone Clinic that I really enjoy, and my symptoms have improved dramatically.",
    rating: 5,
  },
  {
    id: 2,
    name: "Dr Rebecca Peat",
    text: "Exceptional service. I left the clinic feeling empowered and listened to. The doctors are excellent and I'm thrilled I sought help here. I highly recommend her help.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma T.",
    text: "The clinic provides an extremely high level of care and a wonderful approach to this complicated and daunting part of life. I cannot recommend her highly enough.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-4">
            Why People Believe in Us
          </h2>
          <p className="text-lg text-foreground/70 font-sans">
            Over 130+ 5-star reviews on Doctify
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="card-floating p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground/80 font-sans text-base leading-relaxed mb-6">
                {testimonial.text}
              </p>

              {/* Author Name */}
              <p className="font-semibold text-foreground font-sans">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 md:mt-16">
          <a
            href="#"
            className="inline-block text-primary font-semibold hover:underline transition-all"
          >
            See More Reviews Here →
          </a>
        </div>
      </div>
    </section>
  );
}
