import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Siren } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/assessment", label: "Health Assessment" },
  { to: "/dashboard", label: "Wellness Dashboard" },
  { to: "/hospitals", label: "Nearby Hospitals" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-border/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-primary bg-primary/10" }}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary hover:bg-primary/5"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/sos">
              <Button size="sm" className="bg-gradient-emergency text-emergency-foreground hover:opacity-90 rounded-full gap-1.5 animate-sos">
                <Siren className="h-4 w-4" /> SOS
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" variant="outline" className="rounded-full">Login</Button>
            </Link>
          </div>
          <button onClick={() => setOpen(!open)} className="lg:hidden rounded-full p-2 hover:bg-muted" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {open && (
          <div className="lg:hidden border-t border-border/50 px-4 py-3 space-y-1 animate-fade-up">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-primary bg-primary/10" }}
                className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Link to="/sos" onClick={() => setOpen(false)} className="flex-1">
                <Button className="w-full bg-gradient-emergency text-emergency-foreground rounded-full"><Siren className="h-4 w-4 mr-1.5" />SOS</Button>
              </Link>
              <Link to="/auth" onClick={() => setOpen(false)} className="flex-1">
                <Button variant="outline" className="w-full rounded-full">Login</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
