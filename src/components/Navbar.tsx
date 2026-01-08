import { useState } from 'react';
import { ShoppingBag, Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { CartDrawer } from './CartDrawer';
import bowLogo from '@/assets/bow-logo.png';

export const Navbar = () => {
  const { totalItems } = useCart();
  const { user, isAdmin, signOut } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2">
              <img src={bowLogo} alt="Bow logo" className="h-8 w-8 md:h-10 md:w-10 object-contain" />
              <span className="font-display text-2xl md:text-3xl font-semibold text-foreground">
                Bows and Beyond
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#shop" className="font-body text-muted-foreground hover:text-foreground transition-colors">
                Shop All
              </a>
              <a href="#bows" className="font-body text-muted-foreground hover:text-foreground transition-colors">
                Bows
              </a>
              <a href="#scrunchies" className="font-body text-muted-foreground hover:text-foreground transition-colors">
                Scrunchies
              </a>
              <a href="#about" className="font-body text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              {isAdmin && (
                <a href="/admin" className="font-body text-primary font-semibold hover:text-primary/80 transition-colors">
                  Admin Dashboard
                </a>
              )}
            </div>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSignOut}
                  title="Sign Out"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">
                    {totalItems}
                  </span>
                )}
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border animate-slide-up">
              <div className="flex flex-col gap-4">
                <a href="#shop" className="font-body text-foreground py-2" onClick={() => setIsMobileMenuOpen(false)}>
                  Shop All
                </a>
                <a href="#bows" className="font-body text-foreground py-2" onClick={() => setIsMobileMenuOpen(false)}>
                  Bows
                </a>
                <a href="#scrunchies" className="font-body text-foreground py-2" onClick={() => setIsMobileMenuOpen(false)}>
                  Scrunchies
                </a>
                <a href="#about" className="font-body text-foreground py-2" onClick={() => setIsMobileMenuOpen(false)}>
                  About
                </a>
                {isAdmin && (
                  <>
                    <a href="/admin" className="font-body text-primary font-semibold py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      Admin Dashboard
                    </a>
                    <button
                      onClick={handleSignOut}
                      className="font-body text-foreground py-2 text-left"
                    >
                      Sign Out
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
