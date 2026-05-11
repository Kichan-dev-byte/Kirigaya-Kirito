import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Zap, Truck, CheckCircle2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const products = [
  {
    id: 'die-cut',
    name: 'Die-Cut Stickers',
    price: '₱2.50',
    unit: 'per piece',
    image: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=500&auto=format&fit=crop&q=60',
    tags: ['Best Seller', 'Waterproof']
  },
  {
    id: 'kiss-cut',
    name: 'Kiss-Cut Stickers',
    price: '₱150',
    unit: 'per sheet',
    image: 'https://images.unsplash.com/photo-1589828114421-4f114674ff0a?w=500&auto=format&fit=crop&q=60',
    tags: ['Sheet']
  },
  {
    id: 'holographic',
    name: 'Holographic Stickers',
    price: '₱5.00',
    unit: 'per piece',
    image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?w=500&auto=format&fit=crop&q=60',
    tags: ['Premium', 'Shiny']
  },
  {
    id: 'gcash-signage',
    name: 'GCash Acrylic/Laminated Signages',
    price: '₱85',
    unit: 'per piece',
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&auto=format&fit=crop&q=60',
    tags: ['For Business']
  }
];

export function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* BENTO GRID HERO SECTION */}
      <section className="pt-24 pb-12 overflow-hidden px-4 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 min-h-[600px] md:min-h-[768px]">
          {/* Main Hero Block */}
          <div className="md:col-span-7 md:row-span-4 bg-card border border-border rounded-3xl p-8 relative overflow-hidden flex flex-col justify-end group">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
            
            <motion.div 
               initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
               animate={{ opacity: 1, rotate: -12, scale: 1 }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="hidden md:flex absolute top-10 right-10 space-x-2"
            >
              <div className="w-32 h-32 bg-white rounded-full border-4 border-primary shadow-2xl flex items-center justify-center text-black font-bold p-4 text-center leading-tight">DIE-CUT QUALITY</div>
              <div className="w-24 h-24 bg-primary rounded-xl shadow-2xl flex items-center justify-center text-white font-black text-xs p-2 text-center transform translate-y-12">WATER PROOF</div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge variant="outline" className="mb-4 py-1.5 px-4 border-primary/50 text-primary neon-text bg-primary/10 w-fit">
                #1 Premium Sticker Supplier in the PH 🇵🇭
              </Badge>
              <h1 className="text-5xl md:text-6xl font-black leading-none mb-4 tracking-tighter uppercase italic">
                Stickers that<br/><span className="text-primary neon-text">command</span> attention.
              </h1>
              <p className="text-muted-foreground max-w-md text-sm md:text-base leading-relaxed mb-6">
                Premium vinyl printing for Philippine brands. We turn your logos into high-grade die-cut stickers with vibrant precision.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="rounded-xl font-bold uppercase tracking-wider neon-glow text-xs sm:text-sm" asChild>
                  <Link to="/shop">Order Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl font-bold uppercase tracking-wider border-border hover:bg-muted text-xs sm:text-sm" asChild>
                  <Link to="/contact">Get Free Quote</Link>
                </Button>
              </div>
            </motion.div>
          </div>
          
          {/* Interactive Editor Block */}
          <div className="md:col-span-5 md:row-span-2 bg-muted border border-border rounded-3xl p-6 flex flex-col justify-between group">
            <div className="flex justify-between items-start">
              <div className="text-xs font-bold text-muted-foreground tracking-widest uppercase">Interactive Editor</div>
              <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-primary group-hover:scale-110 transition-transform">→</div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-1">Creator Studio</h3>
              <p className="text-xs text-muted-foreground mb-4">Upload designs, weld vectors, and customize dimensions in real-time.</p>
              <Button size="sm" variant="outline" className="w-fit rounded-full text-xs" asChild>
                <Link to="/builder">Try Studio</Link>
              </Button>
            </div>
          </div>
          
          {/* Promo Block */}
          <div className="md:col-span-5 md:row-span-2 bg-primary rounded-3xl p-6 text-primary-foreground flex flex-col justify-between overflow-hidden relative shadow-[0_0_30px_rgba(255,42,42,0.3)]">
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
            <h3 className="text-3xl lg:text-4xl font-black italic uppercase leading-none relative z-10">Rush Print<br/>In 24 Hours</h3>
            <div className="flex items-end justify-between relative z-10 mt-4 md:mt-0">
              <p className="text-xs font-bold bg-black/20 px-3 py-1 rounded-full uppercase tracking-wider">Limited Slots</p>
              <div className="text-4xl font-black">Fast</div>
            </div>
          </div>
          
          {/* Stat Block 1 */}
          <div className="md:col-span-3 md:row-span-2 bg-card border border-border rounded-3xl p-5 flex flex-col items-center justify-center text-center">
            <div className="text-4xl font-black text-primary mb-1 neon-text">10k+</div>
            <div className="text-[10.px] sm:text-xs text-muted-foreground uppercase tracking-widest font-bold">Satisfied Clients</div>
            <div className="mt-4 flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&q=60&sig=${i}`} className="w-full h-full object-cover"/>
                </div>
              ))}
            </div>
          </div>
          
          {/* Best Sellers Block */}
          <div className="md:col-span-6 md:row-span-2 bg-card border border-border rounded-3xl p-6 flex flex-col sm:flex-row items-center sm:space-x-6 gap-4 sm:gap-0">
            <div className="flex-1 w-full">
              <h4 className="text-sm font-bold text-foreground uppercase mb-3 tracking-widest">Our Best Sellers</h4>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-muted-foreground">
                <div className="bg-muted border border-border p-2 rounded-lg truncate">● Holographic</div>
                <div className="bg-muted border border-border p-2 rounded-lg truncate">● Matte Vinyl</div>
                <div className="bg-muted border border-border p-2 rounded-lg truncate">● GCash Standees</div>
                <div className="bg-muted border border-border p-2 rounded-lg truncate">● Die-Cut Decals</div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-16 bg-border"></div>
            <div className="text-center sm:text-right">
              <div className="text-3xl font-black">99.9%</div>
              <div className="text-[10px] sm:text-xs text-primary uppercase font-bold tracking-widest">Print Accuracy</div>
            </div>
          </div>
          
          {/* Review Block */}
          <div className="md:col-span-3 md:row-span-2 bg-card border border-border rounded-3xl p-5 flex flex-col justify-between">
            <div className="flex items-center space-x-1 text-primary mb-2">
              <Star className="w-4 h-4 fill-primary" />
              <Star className="w-4 h-4 fill-primary" />
              <Star className="w-4 h-4 fill-primary" />
              <Star className="w-4 h-4 fill-primary" />
              <Star className="w-4 h-4 fill-primary" />
            </div>
            <p className="text-xs italic text-muted-foreground leading-relaxed flex-1">"Super fast delivery and the quality is definitely premium. My brand labels look professional!"</p>
            <div className="text-[10px] font-bold uppercase tracking-widest text-foreground mt-2">— @CoffeeLabPH</div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Print Products</h2>
              <p className="text-muted-foreground text-lg max-w-xl">Elevate your packaging and branding with our premium materials.</p>
            </div>
            <Button variant="link" className="text-primary mt-4 md:mt-0 group" asChild>
              <Link to="/shop">
                View All Products 
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/product/${product.id}`}>
                  <Card className="group overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-300">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                       <img 
                         src={product.image} 
                         alt={product.name}
                         className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                       />
                       <div className="absolute top-3 left-3 flex gap-2">
                         {product.tags.map(tag => (
                            <Badge key={tag} className="glass text-xs font-semibold">{tag}</Badge>
                         ))}
                       </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="font-black text-xl">{product.price}</span>
                        <span className="text-xs text-muted-foreground">{product.unit}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="py-24 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">How to Order</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] bg-border z-0">
               <div className="h-full bg-primary w-1/2"></div>
            </div>
            
            {[
              { step: 1, title: 'Send / Create Design', desc: 'Upload your file or use our Creator Studio to design your stickers.' },
              { step: 2, title: 'Confirm Layout', desc: 'We will send a digital proof for your approval before printing.' },
              { step: 3, title: 'Receive Order', desc: 'Ships fast nationwide. Get ready to stick them anywhere!' },
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-background border-4 border-primary text-primary flex items-center justify-center text-2xl font-black mb-6 shadow-[0_0_15px_rgba(255,42,42,0.3)]">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to print your brand?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of small businesses in the Philippines who trust StickaHub for their branding needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg rounded-full font-bold shadow-[0_0_20px_rgba(255,42,42,0.4)] hover:shadow-[0_0_30px_rgba(255,42,42,0.6)] transition-shadow">
               Order Custom Stickers
            </Button>
            <Button variant="secondary" size="lg" className="h-14 px-8 text-lg rounded-full font-bold">
               <MessageCircle className="w-5 h-5 mr-2" />
               Chat on Messenger
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
