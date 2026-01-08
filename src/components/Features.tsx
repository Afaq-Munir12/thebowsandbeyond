import { Heart, Leaf, Package, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Handcrafted',
    description: 'Each piece is made with love and attention to detail',
  },
  {
    icon: Leaf,
    title: 'Sustainable',
    description: 'Using eco-friendly materials whenever possible',
  },
  {
    icon: Package,
    title: 'Gift Ready',
    description: 'Beautiful packaging perfect for gifting',
  },
  {
    icon: Sparkles,
    title: 'Premium Quality',
    description: 'Only the finest fabrics and materials',
  },
];

export const Features = () => {
  return (
    <section className="py-16 md:py-24 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background shadow-soft mb-4">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
