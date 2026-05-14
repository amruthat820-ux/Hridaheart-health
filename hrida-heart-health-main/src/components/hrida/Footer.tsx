import { Link } from "@tanstack/react-router";
import { Heart, Phone, Mail, MapPin, Twitter, Instagram, Facebook } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-gradient-to-b from-background to-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground max-w-xs">
            Smart heart healthcare, emergency safety, and wellness monitoring in one trusted platform.
          </p>
          <div className="flex gap-3 pt-2">
            {[Twitter, Instagram, Facebook].map((I, i) => (
              <a key={i} href="#" className="rounded-full p-2 bg-muted hover:bg-primary hover:text-primary-foreground transition-colors">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/dashboard" className="hover:text-primary">Dashboard</Link></li>
            <li><Link to="/assessment" className="hover:text-primary">Health Assessment</Link></li>
            <li><Link to="/hospitals" className="hover:text-primary">Nearby Hospitals</Link></li>
            <li><Link to="/sos" className="hover:text-primary">Emergency SOS</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Hrida</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary">Terms</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Get in touch</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary"/> +1 (800) HRIDA-911</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary"/> care@hrida.health</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary"/> Global, 24/7 support</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 px-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
        © {new Date().getFullYear()} Hrida Health. Made with <Heart className="h-3.5 w-3.5 text-primary fill-primary"/> for safer hearts.
      </div>
    </footer>
  );
}
