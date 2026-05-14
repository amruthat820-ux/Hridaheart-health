import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, Heart, Wind, Activity, Compass, ArrowDown, Pause, Siren, MapPin, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/heart-risk")({
  head: () => ({ meta: [
    { title: "Heart Risk Symptom Checker — Hrida" },
    { name: "description", content: "Quickly check critical symptoms and trigger emergency help if needed." },
  ]}),
  component: HeartRisk,
});

const symptoms = [
  { id: "chest", label: "Chest pain", icon: Heart, severe: true },
  { id: "breath", label: "Breathing difficulty", icon: Wind, severe: true },
  { id: "fast", label: "Fast heartbeat", icon: Activity, severe: false },
  { id: "dizzy", label: "Dizziness", icon: Compass, severe: false },
  { id: "arm", label: "Left arm pain", icon: ArrowDown, severe: true },
  { id: "faint", label: "Fainting", icon: Pause, severe: true },
];

function HeartRisk() {
  const [selected, setSelected] = useState<string[]>([]);
  const [alert, setAlert] = useState(false);

  const toggle = (id: string) => setSelected((s) => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const severeCount = selected.filter((id) => symptoms.find(s => s.id === id)?.severe).length;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8 animate-fade-up">
        <span className="inline-block rounded-full bg-emergency/10 text-emergency px-3 py-1 text-xs font-medium">Heart Risk</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Symptom checker</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">Tap any symptoms you're feeling. We'll guide you to safety in real time.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {symptoms.map((s) => {
          const active = selected.includes(s.id);
          return (
            <button key={s.id} onClick={() => toggle(s.id)}
              className={`text-left rounded-3xl border p-5 shadow-card transition-all ${active ? "bg-emergency text-emergency-foreground border-emergency shadow-glow" : "bg-gradient-card border-border/60 hover:-translate-y-0.5"}`}>
              <div className={`h-11 w-11 rounded-2xl grid place-items-center mb-3 ${active ? "bg-white/20" : "bg-primary/10"}`}>
                <s.icon className={`h-5 w-5 ${active ? "text-white" : "text-primary"}`}/>
              </div>
              <h3 className="font-semibold">{s.label}</h3>
              {s.severe && <span className={`text-xs mt-1 inline-block ${active ? "text-white/80" : "text-emergency"}`}>High urgency</span>}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button onClick={() => setAlert(severeCount >= 1 || selected.length >= 3)} className="rounded-full bg-gradient-primary">Check symptoms</Button>
        <Link to="/sos"><Button variant="outline" className="rounded-full border-emergency text-emergency hover:bg-emergency hover:text-emergency-foreground gap-2"><Siren className="h-4 w-4"/> Trigger SOS</Button></Link>
      </div>

      {alert && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 px-4 animate-fade-up">
          <div className="max-w-md w-full rounded-3xl bg-card border-2 border-emergency p-6 shadow-glow relative">
            <button onClick={() => setAlert(false)} className="absolute right-3 top-3 p-2 rounded-full hover:bg-muted"><X className="h-4 w-4"/></button>
            <div className="h-14 w-14 rounded-full bg-emergency/15 grid place-items-center mb-3 animate-pulse">
              <AlertTriangle className="h-7 w-7 text-emergency"/>
            </div>
            <h3 className="text-xl font-bold text-emergency">Emergency warning</h3>
            <p className="text-sm text-muted-foreground mt-1">Your symptoms may indicate a cardiac emergency. Please act now.</p>
            <div className="mt-5 space-y-2">
              <Link to="/sos" className="block"><Button className="w-full rounded-full bg-gradient-emergency text-emergency-foreground gap-2"><Siren className="h-4 w-4"/> Send SOS & Location</Button></Link>
              <Link to="/hospitals" className="block"><Button variant="outline" className="w-full rounded-full gap-2"><MapPin className="h-4 w-4"/> Nearest hospitals</Button></Link>
              <a href="tel:911" className="block"><Button variant="outline" className="w-full rounded-full gap-2"><Phone className="h-4 w-4"/> Call 911</Button></a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
