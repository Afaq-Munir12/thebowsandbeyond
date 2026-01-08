import { useState, useEffect } from 'react';
import { ProductCard } from './ProductCard';
import { Button } from '@/components/ui/button';
import { Product } from '@/context/CartContext';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

type FilterCategory = 'all' | 'bow' | 'scrunchie';

export const ProductGrid = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } else {
      // Map database fields to Product interface
      const mappedProducts: Product[] = (data || []).map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image_url,
        category: p.category as 'bow' | 'scrunchie',
        color: p.color || '',
      }));
      setProducts(mappedProducts);
    }
    setIsLoading(false);
  };

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <section id="shop" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
            Our Collection
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mt-4">
            Shop All Products
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-lg mx-auto">
            Each piece is carefully crafted with premium materials for a luxurious feel
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12">
          <Button
            variant={activeFilter === 'all' ? 'default' : 'outline'}
            onClick={() => setActiveFilter('all')}
          >
            All
          </Button>
          <Button
            variant={activeFilter === 'bow' ? 'default' : 'outline'}
            onClick={() => setActiveFilter('bow')}
            id="bows"
          >
            Bows
          </Button>
          <Button
            variant={activeFilter === 'scrunchie' ? 'default' : 'outline'}
            onClick={() => setActiveFilter('scrunchie')}
            id="scrunchies"
          >
            Scrunchies
          </Button>
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No products available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
