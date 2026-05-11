import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Upload, ShoppingCart, Truck, ShieldCheck, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Product() {
  const { id } = useParams();
  const [qty, setQty] = useState(100);
  const [size, setSize] = useState('2x2');
  const [finish, setFinish] = useState('matte');
  
  // Mock calculation
  let basePrice = 2.5;
  if(size === '3x3') basePrice = 4;
  if(size === '4x4') basePrice = 6;
  if(finish === 'holographic') basePrice += 2;
  const total = (basePrice * qty).toFixed(2);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-2xl overflow-hidden border border-border relative group">
            <img 
              src="https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=800&auto=format&fit=crop&q=80" 
              alt="Sticker Product" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge className="bg-primary text-white backdrop-blur-md">Best Seller</Badge>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square bg-muted rounded-xl border border-border cursor-pointer hover:border-primary transition-colors overflow-hidden">
                <img src={`https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=200&auto=format&fit=crop&q=60&sig=${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Configurator */}
        <div className="flex flex-col">
          <Badge variant="outline" className="w-fit mb-4 text-xs tracking-widest uppercase">Die-Cut Stickers</Badge>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Custom Die-Cut Stickers</h1>
          <p className="text-muted-foreground text-lg mb-6">
            Thick, durable vinyl protects your stickers from scratches, water & sunlight. Precision cut to any shape.
          </p>

          <div className="text-4xl font-black text-primary mb-8 tracking-tight neon-text">
            ₱{total} <span className="text-base text-muted-foreground font-normal line-through ml-2">₱{(basePrice * qty * 1.2).toFixed(2)}</span>
          </div>

          <div className="space-y-6 flex-1">
            {/* Options */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Size (Inches)</Label>
                <Select value={size} onValueChange={setSize}>
                  <SelectTrigger className="bg-card">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1x1">1" x 1"</SelectItem>
                    <SelectItem value="2x2">2" x 2"</SelectItem>
                    <SelectItem value="3x3">3" x 3"</SelectItem>
                    <SelectItem value="4x4">4" x 4"</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Finish</Label>
                <Select value={finish} onValueChange={setFinish}>
                  <SelectTrigger className="bg-card">
                    <SelectValue placeholder="Select finish" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="matte">Matte</SelectItem>
                    <SelectItem value="glossy">Glossy</SelectItem>
                    <SelectItem value="holographic">Holographic (+₱2)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Quantity</Label>
              <div className="flex items-center gap-4">
                <Input type="number" min="50" max="10000" step="50" value={qty} onChange={(e) => setQty(parseInt(e.target.value) || 50)} className="bg-card text-lg font-bold w-32" />
                <span className="text-sm text-muted-foreground">Price per piece: ₱{basePrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Upload or Design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border">
               <div className="border-2 border-dashed border-border hover:border-primary/50 transition-colors p-6 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer bg-card/50">
                 <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                 <span className="font-semibold text-sm">Upload Artwork</span>
                 <span className="text-xs text-muted-foreground mt-1">PNG, JPG, PDF, SVG</span>
               </div>
               
               <Link to="/builder" className="border-2 border-border hover:border-primary/50 transition-colors p-6 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer bg-card/50 group">
                 <PenTool className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-2" />
                 <span className="font-semibold text-sm">Design Online</span>
                 <span className="text-xs text-muted-foreground mt-1">Use Creator Studio</span>
               </Link>
            </div>
            
            <div className="pt-6">
              <Button size="lg" className="w-full h-14 text-lg font-bold rounded-xl neon-glow">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart — ₱{total}
              </Button>
            </div>

            <div className="flex gap-6 pt-6 text-sm text-muted-foreground border-t border-border justify-center sm:justify-start">
               <div className="flex items-center gap-2"><Truck className="w-4 h-4"/> Rush Shipping Available</div>
               <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Print Guarantee</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Details Tabs */}
      <div className="mt-24">
        <Tabs defaultValue="details" className="w-full max-w-3xl">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="file-prep">File Prep</TabsTrigger>
            <TabsTrigger value="reviews">Reviews (142)</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="p-6 bg-card border border-border mt-2 rounded-xl">
             <h3 className="font-bold text-xl mb-4">Premium Quality Guaranteed</h3>
             <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
               <li>Precisely die-cut to your custom shape</li>
               <li>Thick, waterproof premium vinyl</li>
               <li>UV protective laminate prevents fading outdoors</li>
               <li>Microwave and dishwasher safe</li>
               <li>Strong adhesive but removable without residue</li>
             </ul>
          </TabsContent>
          <TabsContent value="file-prep" className="p-6 bg-card border border-border mt-2 rounded-xl">
            <h3 className="font-bold text-xl mb-4">How to prepare your file</h3>
            <p className="text-muted-foreground mb-4">For the best print quality, please follow these guidelines:</p>
            <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
               <li>Minimum 300 DPI resolution</li>
               <li>CMYK color mode preferred</li>
               <li>Ensure transparent background for die-cuts</li>
               <li>Leave 1/8" bleed if color goes to the edge</li>
             </ul>
          </TabsContent>
          <TabsContent value="reviews" className="p-6 bg-card border border-border mt-2 rounded-xl">
             <div className="text-center py-8 text-muted-foreground">
               Reviews loading...
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
