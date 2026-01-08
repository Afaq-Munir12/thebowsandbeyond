import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { ProductGrid } from '@/components/ProductGrid';
import { About } from '@/components/About';
import { InstagramFollow } from '@/components/InstagramFollow';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <ProductGrid />
      <About />
      <InstagramFollow />
      <Footer />
    </main>
  );
};

export default Index;
