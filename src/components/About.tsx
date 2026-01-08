import { Button } from '@/components/ui/button';
import bowPink from '@/assets/bow-pink.jpg';

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative animate-fade-up">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-card">
              <img
                src={bowPink}
                alt="Handcrafted bow"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-primary/20 -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-secondary -z-10" />
          </div>

          {/* Content */}
          <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <span className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mt-4 mb-6">
              Made with Love, Worn with Joy
            </h2>
            <div className="space-y-4 font-body text-muted-foreground">
              <p>
                Bloom & Bow began as a small passion project in 2020. What started as creating 
                hair accessories for friends and family quickly blossomed into something more.
              </p>
              <p>
                Today, we're proud to offer a carefully curated collection of bows and scrunchies, 
                each piece thoughtfully designed and handcrafted with premium materials.
              </p>
              <p>
                Our mission is simple: to create beautiful accessories that make you feel special, 
                one bow at a time.
              </p>
            </div>
            <Button variant="outline" size="lg" className="mt-8">
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
