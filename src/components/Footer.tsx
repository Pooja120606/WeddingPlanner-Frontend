import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 mandala-bg opacity-10" />
      <div className="container relative z-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="font-serif text-xl font-bold mb-3">🕊️ Wedding Planner</h3>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Crafting unforgettable Indian weddings with elegance, tradition, and modern flair.
            </p>
          </div>
          <div>
            <h4 className="font-serif font-semibold mb-4 text-accent">Quick Links</h4>
            <div className="flex flex-col gap-2.5 text-sm text-primary-foreground/60">
              <Link to="/browse" className="hover:text-accent transition-colors">Browse Vendors</Link>
              <Link to="/packages" className="hover:text-accent transition-colors">Wedding Packages</Link>
              <Link to="/gallery" className="hover:text-accent transition-colors">Gallery</Link>
              <Link to="/book" className="hover:text-accent transition-colors">Book Now</Link>
            </div>
          </div>
          <div>
            <h4 className="font-serif font-semibold mb-4 text-accent">Services</h4>
            <div className="flex flex-col gap-2.5 text-sm text-primary-foreground/60">
              <span>Venue Booking</span>
              <span>Event Decoration</span>
              <span>Photography</span>
              <span>Catering Services</span>
            </div>
          </div>
          <div>
            <h4 className="font-serif font-semibold mb-4 text-accent">Contact</h4>
            <div className="text-sm text-primary-foreground/60 space-y-2.5">
              <p>📧 hello@weddingplanner.in</p>
              <p>📞 +91 70213 41067</p>
              <p>📍 Mumbai, India</p>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-primary-foreground/15 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/40">
          <span>© {new Date().getFullYear()} Wedding Planner. All rights reserved.</span>
          <span className="flex items-center gap-1">Made with <Heart className="h-3 w-3 text-accent fill-current" /> in India</span>
        </div>
      </div>
    </footer>
  );
}
