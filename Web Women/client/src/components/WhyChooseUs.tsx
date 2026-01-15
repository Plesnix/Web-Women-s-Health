/**
 * Why Choose Us Section - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - Alternating text/image layout for visual interest
 * - Warm beige background for section separation
 * - Large, compelling imagery
 * - Smooth animations and transitions
 */

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* First Block: Text Left, Image Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
          {/* Text Content */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-6">
              Evidence-Based Care
            </h2>
            <p className="text-lg text-foreground/80 font-sans mb-6 leading-relaxed">
              We cut through the confusion and misinformation surrounding hormone health. Our treatments are based on the latest research and tailored to your individual needs—no generic solutions.
            </p>
            <p className="text-lg italic text-primary font-serif font-medium">
              "Science-backed treatment plans"
            </p>
          </div>

          {/* Image */}
          <div className="flex justify-center animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <div className="relative w-full max-w-md">
              <img
                src="/images/why-choose-us.jpg"
                alt="Diverse women with healthcare team"
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>

        {/* Second Block: Image Left, Text Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center order-2 md:order-1 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="relative w-full max-w-md">
              <img
                src="/images/services-consultation.jpg"
                alt="Healthcare provider consultation"
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 md:order-2 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-6">
              Specialist Expertise
            </h2>
            <p className="text-lg text-foreground/80 font-sans mb-6 leading-relaxed">
              Our clinicians have advanced training specifically in women's hormone health. We don't just treat symptoms—we understand the complex interplay of hormones and how they affect every aspect of your wellbeing.
            </p>
            <p className="text-lg italic text-primary font-serif font-medium">
              "Specialist knowledge you can trust"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
