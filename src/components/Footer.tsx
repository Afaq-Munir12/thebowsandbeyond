import { Instagram, Facebook, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-semibold mb-4">Bows and Beyond</h3>
            <p className="font-body text-background/70 max-w-sm">
              Handcrafted hair accessories made with love. Beautiful bows and scrunchies 
              to add a touch of elegance to any look.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Shop</h4>
            <ul className="space-y-3 font-body text-background/70">
              <li><a href="#shop" className="hover:text-background transition-colors">All Products</a></li>
              <li><a href="#bows" className="hover:text-background transition-colors">Bows</a></li>
              <li><a href="#scrunchies" className="hover:text-background transition-colors">Scrunchies</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Help</h4>
            <ul className="space-y-3 font-body text-background/70">
              <li><a href="#" className="hover:text-background transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-background transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-background/50">
            © 2025 Bows and Beyond. All rights reserved.
          </p>
          <a 
            href="/auth" 
            className="font-body text-xs text-background/30 hover:text-background/50 transition-colors"
          >
            Admin Login
          </a>
        </div>
      </div>
    </footer>
  );
};
