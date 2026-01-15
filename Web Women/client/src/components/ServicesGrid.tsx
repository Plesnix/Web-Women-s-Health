/**
 * Services Grid - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - 3-card grid layout with responsive stacking
 * - Floating card effect with subtle shadows
 * - Large, high-quality images for each service
 * - Smooth hover animations
 * - Rounded corners (16px) for organic feel
 */

import { ArrowRight } from "lucide-react";

interface ServiceCard {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

const services: ServiceCard[] = [
  {
    id: 1,
    title: "Menopause Support",
    description:
      "Navigate menopause with expert guidance, personalized treatment plans, and compassionate care tailored to your symptoms and lifestyle.",
    image: "/images/services-menopause.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Wellness & Prevention",
    description:
      "Proactive health management through comprehensive wellness programs, preventive screenings, and lifestyle optimization strategies.",
    image: "/images/services-wellness.jpg",
    link: "#",
  },
  {
    id: 3,
    title: "Hormone Therapy",
    description:
      "Safe, evidence-based hormone replacement therapy customized to your individual needs, with ongoing monitoring and support.",
    image: "/images/services-consultation.jpg",
    link: "#",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-4">
            How We Can Help You
          </h2>
          <p className="text-lg text-foreground/70 font-sans max-w-2xl mx-auto">
            Comprehensive care designed to support your health journey at every stage
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="card-floating overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Service Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Service Content */}
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-sans font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground/70 font-sans text-base leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href={`/service/${service.id}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
                >
                  Read More
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
