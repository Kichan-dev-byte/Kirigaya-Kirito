export function About() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto space-y-12">
        <h1 className="text-4xl md:text-6xl font-black text-center mb-8">We print stickers.<br/>You build your brand.</h1>
        
        <div className="aspect-video bg-muted rounded-3xl overflow-hidden mb-12">
           <img 
             src="https://images.unsplash.com/photo-1626786139414-9426fcd9f5da?w=1200&auto=format&fit=crop&q=80" 
             alt="Printing Workshop" 
             className="w-full h-full object-cover"
           />
        </div>
        
        <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
           <p className="text-xl text-foreground font-medium mb-6">
             StickaHub started with a simple belief: Filipino entrepreneurs deserve premium quality printing without the crazy minimum order requirements.
           </p>
           
           <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Our Mission</h3>
           <p>
             We are deeply passionate about helping small businesses, artists, and creators in the Philippines make their mark. Whether you are a cafe owner needing cups labels, an illustrator selling die-cut waterproof stickers, or a motorcycle shop needing durable decals, we are your partners in print.
           </p>
           
           <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">The StickaHub Standard</h3>
           <p>
             We don't cut corners. We use top-of-the-line large format eco-solvent and UV printers. Our vinyls are tested against sun, rain, and scratches. Every layout passed through our system is meticulously checked by our designers to ensure the cut-lines are perfect.
           </p>
        </div>
      </div>
    </div>
  );
}
