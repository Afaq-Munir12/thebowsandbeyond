import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/40" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-up">
            Handcrafted with Love
          </span>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-foreground mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Bows and Beyond
          </h1>
          
          <p className="font-body text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Discover our collection of elegant hair bows and luxurious scrunchies. Perfect for adding a touch of charm to any look.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="lg" asChild>
              <a href="#shop">Shop Collection</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#about">Our Story</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
