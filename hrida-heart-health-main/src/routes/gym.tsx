import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, Beef, Droplet, Moon, Cigarette, Wine, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/gym")({
  head: () => ({ meta: [
    { title: "Gym Person — Hrida" },
    { name: "description", content: "Heart-safe training, protein, recovery and analytics for active lifestyles." },
  ]}),
  component: Gym,
});

function Gym() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-8">
      <header className="animate-fade-up">
        <span className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">Gym Person</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Train smart. Recover smarter.</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">Heart-safe fitness analytics, protein guidance and recovery plans for peak performance.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: Beef, title: "Protein diet", desc: "1.6–2.2 g/kg body weight, spread across 4 meals." },
          { icon: Droplet, title: "Hydration", desc: "Add 500ml per hour of training. Electrolytes for >90 min." },
          { icon: Dumbbell, title: "Workout schedule", desc: "Push / Pull / Legs split with 1 active recovery day." },
          { icon: Moon, title: "Recovery sleep", desc: "8 hours minimum. Track HRV trends weekly." },
          { icon: Cigarette, title: "Smoking warning", desc: "Even social smoking reduces VO₂ max significantly." },
          { icon: Wine, title: "Alcohol caution", desc: "Limits muscle protein synthesis up to 24 hours." },
        ].map((c, i) => (
          <div key={i} className="rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 grid place-items-center mb-3"><c.icon className="h-6 w-6 text-primary"/></div>
            <h3 className="font-semibold text-lg">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary"/> Weekly fitness analytics</h3>
          <span className="text-xs text-muted-foreground">Volume (kg)</span>
        </div>
        <div className="flex items-end gap-3 h-44">
          {[40, 65, 55, 80, 70, 92, 60].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-t-xl bg-gradient-primary" style={{ height: `${v}%` }}/>
              <span className="text-xs text-muted-foreground">{["M","T","W","T","F","S","S"][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
