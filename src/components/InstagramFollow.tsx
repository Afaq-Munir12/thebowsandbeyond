import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const InstagramFollow = () => {
  return (
    <section className="py-20 md:py-28 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <span className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
            Stay Connected
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6">
            Follow Us on Instagram
          </h2>
          <p className="font-body text-muted-foreground mb-8">
            Get inspired by our latest styles, behind-the-scenes content, and exclusive updates!
          </p>

          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button variant="hero" size="lg" className="gap-3">
              <Instagram className="h-5 w-5" />
              Follow Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
