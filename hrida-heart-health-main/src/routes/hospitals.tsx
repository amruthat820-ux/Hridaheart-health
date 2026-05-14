import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Navigation2, Phone, Ambulance, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/hospitals")({
  head: () => ({ meta: [
    { title: "Nearby Hospitals — Hrida" },
    { name: "description", content: "Find nearby hospitals, emergency rooms and ambulance contacts." },
  ]}),
  component: Hospitals,
});

const hospitals = [
  { name: "St. Mary's Heart Center", distance: "0.8 km", time: "3 min", emergency: true, phone: "+1 555 0101" },
  { name: "City General Hospital", distance: "1.6 km", time: "6 min", emergency: true, phone: "+1 555 0102" },
  { name: "Riverside Medical", distance: "2.4 km", time: "9 min", emergency: false, phone: "+1 555 0103" },
  { name: "Sunrise Cardiology", distance: "3.1 km", time: "12 min", emergency: true, phone: "+1 555 0104" },
];

function Hospitals() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <header className="mb-8 animate-fade-up">
        <span className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">Nearby Hospitals</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Help, just around the corner</h1>
        <p className="mt-2 text-muted-foreground">Live hospital list with distance, ER status and one-tap directions.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-3xl bg-gradient-card border border-border/60 p-2 shadow-card overflow-hidden h-[420px] relative">
          <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_30%_40%,oklch(0.78_0.1_22/.5),transparent_50%),radial-gradient(circle_at_70%_60%,oklch(0.85_0.06_60/.6),transparent_55%)]"/>
          <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground/20"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>
          {[
            { x: "30%", y: "40%" },{ x: "55%", y: "55%" },{ x: "70%", y: "30%" },{ x: "45%", y: "70%" },
          ].map((p, i) => (
            <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: p.x, top: p.y }}>
              <div className="h-4 w-4 rounded-full bg-emergency animate-sos shadow-glow"/>
              <MapPin className="h-6 w-6 text-emergency -mt-1"/>
            </div>
          ))}
          <div className="absolute bottom-3 left-3 glass rounded-full px-3 py-1.5 text-xs font-medium">Interactive map preview</div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          {hospitals.map((h, i) => (
            <div key={i} className="rounded-2xl bg-gradient-card border border-border/60 p-5 shadow-card hover:shadow-soft transition">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{h.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3"/> {h.distance} · <Clock className="h-3 w-3"/> {h.time}
                  </p>
                </div>
                {h.emergency && <span className="rounded-full bg-emergency/15 text-emergency text-[10px] font-bold px-2 py-1">ER 24/7</span>}
              </div>
              <div className="flex gap-2 mt-3">
                <Button size="sm" className="rounded-full bg-gradient-primary flex-1 gap-1.5"><Navigation2 className="h-3.5 w-3.5"/>Directions</Button>
                <a href={`tel:${h.phone}`}><Button size="sm" variant="outline" className="rounded-full gap-1.5"><Phone className="h-3.5 w-3.5"/></Button></a>
                <a href="tel:911"><Button size="sm" variant="outline" className="rounded-full gap-1.5 border-emergency text-emergency"><Ambulance className="h-3.5 w-3.5"/></Button></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
