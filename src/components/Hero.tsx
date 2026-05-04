import Link from "next/link";

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  backgroundImage?: string;
}

const Hero = ({
  title = "Delicious Fast Food Delivered Fast!",
  subtitle = "Welcome to Day and Night - Gambat's favorite fast food destination. Fresh ingredients, amazing taste, unforgettable experience.",
  ctaText = "Order Now",
  ctaLink = "/order",
  secondaryCtaText = "View Menu",
  secondaryCtaLink = "/menu",
  backgroundImage = "/images/hero-bg.jpg",
}: HeroProps) => {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gray-900">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            opacity: 0.6,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="heading-1 text-white mb-6 animate-fade-in-up">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
          <Link href={ctaLink} className="btn-primary text-lg px-8">
            {ctaText}
          </Link>
          <Link href={secondaryCtaLink} className="btn-outline text-lg px-8">
            {secondaryCtaText}
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center">
          <div className="w-2 h-3 bg-white rounded-full mt-2 animate-ping" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
