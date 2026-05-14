import { createFileRoute } from "@tanstack/react-router";
import { Apple, Droplet, Moon, Activity, Smile, Heart } from "lucide-react";

export const Route = createFileRoute("/wellness")({
  head: () => ({ meta: [
    { title: "Wellness — Normal Person — Hrida" },
    { name: "description", content: "Daily wellness, nutrition, hydration, sleep and heart-safe lifestyle guidance." },
  ]}),
  component: Wellness,
});

const tips = [
  { icon: Apple, title: "Nutrition guidance", desc: "Mediterranean-style meals: greens, olive oil, lean proteins, whole grains.", color: "emerald" },
  { icon: Droplet, title: "Hydration", desc: "8 glasses today. Sip every 45 minutes for steady energy.", color: "sky" },
  { icon: Moon, title: "Sleep schedule", desc: "Aim for 7–9 hours. Wind down 30 minutes before bed.", color: "violet" },
  { icon: Activity, title: "Daily movement", desc: "30 min brisk walk + 10 min mobility keeps your heart happy.", color: "primary" },
  { icon: Smile, title: "Stress reduction", desc: "Box breathing 4-4-4-4, twice daily. Calm beats cortisol.", color: "amber" },
  { icon: Heart, title: "Heart-safe living", desc: "Limit added sugar & processed foods. Sunlight + smiles.", color: "rose" },
];

function Wellness() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <header className="mb-10 animate-fade-up">
        <span className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">Normal Person</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Daily wellness, made simple</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">Small habits, big heart wins. Track, learn and stay ahead with gentle daily guidance.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tips.map((t, i) => (
          <div key={i} className="rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card hover:-translate-y-0.5 transition-all">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 grid place-items-center mb-3"><t.icon className="h-6 w-6 text-primary"/></div>
            <h3 className="font-semibold text-lg">{t.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
            <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-gradient-primary" style={{ width: `${50 + i * 8}%` }}/>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card">
        <h3 className="font-semibold mb-4">This week's progress</h3>
        <div className="flex items-end gap-3 h-40">
          {[55, 72, 60, 88, 70, 92, 80].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-t-xl bg-gradient-primary" style={{ height: `${v}%` }}/>
              <span className="text-xs text-muted-foreground">{["M","T","W","T","F","S","S"][i]}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
