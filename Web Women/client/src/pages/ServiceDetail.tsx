/**
 * Service Detail Page - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - Dynamic service pages based on service ID
 * - Consistent with landing page design
 * - Includes hero, detailed content, and CTA sections
 */

import { useParams, useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface ServiceContent {
  id: number;
  title: string;
  subtitle: string;
  heroImage: string;
  overview: string;
  benefits: string[];
  process: string[];
  faq: { question: string; answer: string }[];
}

const serviceData: Record<number, ServiceContent> = {
  1: {
    id: 1,
    title: "Menopause Support",
    subtitle: "Navigate this life transition with expert guidance and compassionate care",
    heroImage: "/images/services-menopause.jpg",
    overview:
      "Menopause is a natural transition, but it doesn't have to be a difficult one. Our specialists understand the complex physical and emotional changes you're experiencing and provide personalized treatment plans to help you feel like yourself again.",
    benefits: [
      "Personalized hormone therapy tailored to your symptoms",
      "Management of hot flashes, night sweats, and mood changes",
      "Bone health assessment and prevention strategies",
      "Cardiovascular health monitoring during transition",
      "Lifestyle optimization for better sleep and energy",
      "Ongoing support and regular monitoring",
    ],
    process: [
      "Comprehensive health assessment and symptom evaluation",
      "Detailed hormone level testing and analysis",
      "Personalized treatment plan development",
      "Regular follow-up appointments to monitor progress",
      "Adjustments to treatment as needed",
      "Long-term wellness support",
    ],
    faq: [
      {
        question: "What age does menopause typically start?",
        answer:
          "Most women experience menopause between ages 45-55, though it can occur earlier or later. Perimenopause (the transition period) can last 4-10 years.",
      },
      {
        question: "Is hormone replacement therapy safe?",
        answer:
          "When prescribed appropriately and monitored regularly, HRT can be safe and effective. We assess individual risk factors and use the lowest effective dose.",
      },
      {
        question: "What are the alternatives to HRT?",
        answer:
          "We offer multiple approaches including lifestyle modifications, non-hormonal medications, and natural remedies tailored to your preferences.",
      },
      {
        question: "How long will I need treatment?",
        answer:
          "Treatment duration varies by individual. Some women need support for a few years, others longer. We work with you to find the right timeline.",
      },
    ],
  },
  2: {
    id: 2,
    title: "Wellness & Prevention",
    subtitle: "Proactive health management for optimal wellbeing at every life stage",
    heroImage: "/images/services-wellness.jpg",
    overview:
      "Prevention is the foundation of good health. Our comprehensive wellness programs are designed to help you maintain optimal health, prevent disease, and optimize your quality of life through evidence-based strategies.",
    benefits: [
      "Comprehensive health screening and assessment",
      "Personalized wellness plans based on your health goals",
      "Preventive screening for common women's health conditions",
      "Nutritional counseling and optimization",
      "Exercise and lifestyle recommendations",
      "Mental health and stress management support",
    ],
    process: [
      "Initial comprehensive health evaluation",
      "Laboratory testing and health metrics assessment",
      "Personalized wellness plan development",
      "Regular monitoring and progress tracking",
      "Lifestyle coaching and support",
      "Ongoing adjustments based on results",
    ],
    faq: [
      {
        question: "How often should I have wellness checkups?",
        answer:
          "We recommend annual comprehensive wellness assessments, with more frequent visits if you have specific health concerns or risk factors.",
      },
      {
        question: "What's included in a wellness plan?",
        answer:
          "Plans typically include nutrition guidance, exercise recommendations, stress management, preventive screenings, and lifestyle modifications tailored to your needs.",
      },
      {
        question: "Can wellness programs help prevent disease?",
        answer:
          "Yes, proactive wellness management can significantly reduce your risk of chronic diseases like diabetes, heart disease, and certain cancers.",
      },
      {
        question: "How long before I see results?",
        answer:
          "Many people notice improvements in energy and wellbeing within 4-6 weeks. More significant health improvements typically appear over 3-6 months.",
      },
    ],
  },
  3: {
    id: 3,
    title: "Hormone Therapy",
    subtitle: "Safe, evidence-based hormone replacement tailored to your individual needs",
    heroImage: "/images/services-consultation.jpg",
    overview:
      "Hormone replacement therapy (HRT) can be transformative when prescribed appropriately. Our specialists use the latest research and individualized approaches to help you achieve hormonal balance and improve your quality of life.",
    benefits: [
      "Relief from menopausal symptoms",
      "Improved bone density and reduced fracture risk",
      "Enhanced cardiovascular health",
      "Better mood stability and cognitive function",
      "Improved sleep quality and energy levels",
      "Personalized dosing and delivery methods",
    ],
    process: [
      "Detailed hormone level testing and analysis",
      "Assessment of individual risk factors and contraindications",
      "Discussion of HRT options (estrogen, progesterone, testosterone)",
      "Selection of appropriate delivery method (pills, patches, creams)",
      "Regular monitoring with follow-up blood work",
      "Ongoing adjustments to optimize results",
    ],
    faq: [
      {
        question: "What types of hormone therapy are available?",
        answer:
          "We offer multiple options including bioidentical hormones, synthetic hormones, and various delivery methods (oral, transdermal, topical) tailored to your needs.",
      },
      {
        question: "How long does it take to feel the effects?",
        answer:
          "Most patients notice improvements within 2-4 weeks, with optimal results typically achieved within 8-12 weeks.",
      },
      {
        question: "Are there side effects?",
        answer:
          "Side effects are usually minimal and temporary. We monitor closely and adjust dosing as needed to minimize any discomfort.",
      },
      {
        question: "Can I stop hormone therapy anytime?",
        answer:
          "Yes, you can stop at any time. We work with you to develop a plan if you decide to discontinue therapy.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const serviceId = parseInt(params.id || "1");
  const service = serviceData[serviceId];

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-serif font-semibold mb-4">Service not found</h1>
          <button
            onClick={() => setLocation("/")}
            className="text-primary font-semibold hover:underline"
          >
            ← Back to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Back Button */}
      <div className="bg-white border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            <ArrowLeft size={20} />
            Back to Services
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="animate-in fade-in slide-in-from-left-8 duration-700">
              <h1 className="text-5xl md:text-6xl font-serif font-semibold text-foreground leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-foreground/70 font-sans mb-8">
                {service.subtitle}
              </p>
              <button className="btn-primary">Book Consultation</button>
            </div>

            <div className="flex justify-center animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-auto rounded-2xl shadow-lg object-cover max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-serif font-semibold text-foreground mb-6">
              Overview
            </h2>
            <p className="text-lg text-foreground/80 font-sans leading-relaxed">
              {service.overview}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-12 text-center">
            Key Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {service.benefits.map((benefit, index) => (
              <div
                key={index}
                className="card-floating p-6 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <span className="text-primary font-semibold">✓</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold font-sans">{benefit}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-12 text-center">
            Our Process
          </h2>
          <div className="max-w-3xl mx-auto">
            {service.process.map((step, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white font-semibold">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-lg text-foreground/80 font-sans">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {service.faq.map((item, index) => (
              <div key={index} className="card-floating p-6">
                <h3 className="text-lg font-semibold text-foreground font-sans mb-3">
                  {item.question}
                </h3>
                <p className="text-foreground/70 font-sans leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/10 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-foreground/70 font-sans mb-8 max-w-2xl mx-auto">
            Schedule a consultation with one of our specialists to discuss how we can help you achieve your health goals.
          </p>
          <button className="btn-primary">Book Your Consultation</button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
