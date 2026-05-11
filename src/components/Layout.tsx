import { Outlet, Link } from 'react-router-dom';
import { Home, ShoppingBag, LayoutDashboard, Brush, Info, Phone, Menu, X, Paintbrush } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';

export function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Add dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'pt-4' : 'pt-6'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <nav className="flex justify-between items-center bg-card border border-border rounded-2xl px-4 md:px-6 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md">
            <Link to="/" className="flex items-center space-x-2 z-50">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-black text-white italic shadow-[0_0_15px_rgba(255,42,42,0.4)]">
                S
              </div>
              <span className="text-xl font-bold tracking-tighter hidden sm:block">STICKAHUB<span className="text-primary">.</span></span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted-foreground">
              <NavLink to="/shop">Shop</NavLink>
              <NavLink to="/builder">Custom Builder</NavLink>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Link to="/admin">
                <Button variant="outline" size="sm" className="rounded-full text-xs px-4 h-9 bg-muted border-border hover:bg-muted/80">
                  Admin Portal
                </Button>
              </Link>
              <Button size="sm" className="rounded-full text-xs px-5 h-9 font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_10px_rgba(255,42,42,0.3)] transition-all">
                ORDER NOW
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden z-50 p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            <NavLink to="/" onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
            <NavLink to="/shop" onClick={() => setMobileMenuOpen(false)}>Shop</NavLink>
            <NavLink to="/builder" onClick={() => setMobileMenuOpen(false)}>Creator Studio</NavLink>
            <NavLink to="/about" onClick={() => setMobileMenuOpen(false)}>About</NavLink>
            <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</NavLink>
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>Admin Dashboard</Link>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen pt-[72px]">
        <Outlet />
      </main>

      <div className="container mx-auto px-4 lg:px-8 pb-6">
        <footer className="bg-card border border-border rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-xs font-bold text-muted-foreground uppercase tracking-widest gap-4 md:gap-0 mt-20">
          <div>Based in Metro Manila, Philippines • Nationwide Shipping</div>
          <div className="flex space-x-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Facebook</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-primary cursor-pointer transition-colors">GCash Integrated</span>
          </div>
          <div>© {new Date().getFullYear()} StickaHub Studio</div>
        </footer>
      </div>
    </div>
  );
}

function NavLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
    </Link>
  );
}
