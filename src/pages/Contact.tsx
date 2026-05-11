import { MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Contact() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Let's connect.</h1>
        <p className="text-xl text-muted-foreground">
          Have an inquiry for a bulk order? Need help with an ongoing printing request? We're here for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <div className="space-y-8">
           <div className="flex items-start gap-4">
             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
               <MapPin className="w-6 h-6" />
             </div>
             <div>
               <h3 className="text-xl font-bold mb-1">Our Workshop</h3>
               <p className="text-muted-foreground">123 Printing Avenue, Makati City<br/>Metro Manila, Philippines 1200</p>
             </div>
           </div>
           
           <div className="flex items-start gap-4">
             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
               <Phone className="w-6 h-6" />
             </div>
             <div>
               <h3 className="text-xl font-bold mb-1">Call Us</h3>
               <p className="text-muted-foreground">+63 917 123 4567<br/>Mon-Sat: 9AM to 6PM</p>
             </div>
           </div>
           
           <div className="flex items-start gap-4">
             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
               <Mail className="w-6 h-6" />
             </div>
             <div>
               <h3 className="text-xl font-bold mb-1">Email</h3>
               <p className="text-muted-foreground">hello@stickahub.ph</p>
             </div>
           </div>
           
           <div className="pt-8 border-t border-border">
             <h3 className="text-lg font-bold mb-4">Fast response?</h3>
             <Button className="w-full sm:w-auto h-12 neon-glow">
                Chat via Messenger
             </Button>
           </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card p-8 rounded-2xl border border-border">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
          <form className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <Label>First Name</Label>
                 <Input placeholder="Juan" className="bg-background" />
               </div>
               <div className="space-y-2">
                 <Label>Last Name</Label>
                 <Input placeholder="Dela Cruz" className="bg-background" />
               </div>
             </div>
             <div className="space-y-2">
               <Label>Email</Label>
               <Input type="email" placeholder="juan@example.com" className="bg-background" />
             </div>
             <div className="space-y-2">
               <Label>Message</Label>
               <textarea 
                 className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                 placeholder="How can we help you?"
               />
             </div>
             <Button className="w-full h-12 text-lg">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
