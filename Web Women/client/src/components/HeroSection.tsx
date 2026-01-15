/**
 * Hero Section - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - Asymmetric split layout (text left, image right)
 * - Large, elegant typography with Lora serif font
 * - Warm, calming color palette
 * - Smooth entrance animations
 * - Responsive stacking on mobile
 */

export default function HeroSection() {
  return (
    <section id="home" className="bg-background py-12 md:py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center animate-in fade-in slide-in-from-left-8 duration-700">
            <h1 className="text-5xl md:text-6xl font-serif font-semibold text-foreground leading-tight mb-6">
              Empowering Women's Health
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 font-sans font-normal mb-8 leading-relaxed">
              Experience compassionate, evidence-based care tailored to your unique health needs. Our specialists are dedicated to helping you feel your best at every stage of life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">Book Now</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <div className="relative w-full max-w-md">
              <img
                src="/images/hero-banner.jpg"
                alt="Professional woman in clinic"
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
              />
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
