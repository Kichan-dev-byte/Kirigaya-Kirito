import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const categories = ['All', 'Die-Cut', 'Kiss-Cut', 'Holographic', 'Waterproof', 'Signages'];

const allProducts = [
  { id: '1', name: 'Custom Die-Cut Stickers', price: '₱2.50', category: 'Die-Cut', image: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=500&auto=format&fit=crop&q=60' },
  { id: '2', name: 'Kiss-Cut Sticker Sheet', price: '₱150.00', category: 'Kiss-Cut', image: 'https://images.unsplash.com/photo-1589828114421-4f114674ff0a?w=500&auto=format&fit=crop&q=60' },
  { id: '3', name: 'Premium Holographic', price: '₱5.00', category: 'Holographic', image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?w=500&auto=format&fit=crop&q=60' },
  { id: '4', name: 'GCash Acrylic Signage', price: '₱85.00', category: 'Signages', image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&auto=format&fit=crop&q=60' },
  { id: '5', name: 'Waterproof Vinyl Labels', price: '₱3.00', category: 'Waterproof', image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&auto=format&fit=crop&q=60' },
  { id: '6', name: 'Clear/Transparent Decals', price: '₱4.00', category: 'Die-Cut', image: 'https://images.unsplash.com/photo-1578308272901-d00beaccd2ac?w=500&auto=format&fit=crop&q=60' },
];

export function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredProducts = allProducts.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black mb-2">Shop Printing</h1>
          <p className="text-muted-foreground">Select a product to customize and order.</p>
        </div>
        <div className="w-full md:w-auto relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            className="pl-10 w-full md:w-80 bg-card border-border focus:border-primary" 
            placeholder="Search stickers..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-24 bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-2 font-bold mb-4 font-heading text-lg">
              <Filter className="w-5 h-5" /> Categories
            </div>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat ? 'bg-primary text-primary-foreground font-medium' : 'hover:bg-muted text-muted-foreground hover:text-foreground'}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No products found.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Link to={`/product/${product.id}`}>
                    <Card className="group overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                      <div className="relative aspect-square overflow-hidden bg-muted">
                         <img 
                           src={product.image} 
                           alt={product.name}
                           className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                         />
                         <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Badge className="bg-primary text-white neon-glow">Quick View</Badge>
                         </div>
                      </div>
                      <CardContent className="p-5 flex flex-col flex-1">
                        <Badge variant="outline" className="w-fit mb-2 text-[10px] uppercase tracking-wider">{product.category}</Badge>
                        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
                        <div className="mt-auto pt-4 flex items-center justify-between">
                          <span className="font-black text-xl">{product.price}<span className="text-xs text-muted-foreground font-normal"> / base</span></span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
