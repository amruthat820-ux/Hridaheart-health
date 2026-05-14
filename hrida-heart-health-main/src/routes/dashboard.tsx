import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Activity, Dumbbell, AlertTriangle, Siren, Droplet, Moon, Footprints, ArrowRight } from "lucide-react";
import { EcgLine } from "@/components/hrida/EcgLine";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [
    { title: "Wellness Dashboard — Hrida" },
    { name: "description", content: "Premium healthcare dashboard with vitals, insights and quick navigation." },
  ]}),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 animate-fade-up">
        <div>
          <p className="text-sm text-muted-foreground">Good morning,</p>
          <h1 className="text-3xl font-bold tracking-tight">Your Wellness Dashboard</h1>
        </div>
        <Link to="/sos">
          <button className="rounded-full bg-gradient-emergency text-emergency-foreground px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 animate-sos">
            <Siren className="h-4 w-4"/> Emergency SOS
          </button>
        </Link>
      </div>

      {/* Top stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Heart} label="Heart Rate" value="72" unit="bpm" tone="primary" pulse>
          <div className="h-10 text-primary"><EcgLine className="w-full h-full"/></div>
        </StatCard>
        <StatCard icon={Activity} label="Health Score" value="92" unit="/100" tone="emerald" progress={92}/>
        <StatCard icon={Droplet} label="Hydration" value="1.6" unit="L / 2.5L" tone="sky" progress={64}/>
        <StatCard icon={Moon} label="Sleep" value="7.4" unit="hrs" tone="violet" progress={82}/>
      </div>

      {/* Profiles */}
      <div>
        <h2 className="text-xl font-bold mb-4">Choose your wellness profile</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { to: "/wellness", title: "Normal Person", desc: "Balanced wellness routines", icon: Heart, grad: "from-rose-100 to-amber-50" },
            { to: "/gym", title: "Gym Person", desc: "Fitness, protein & recovery", icon: Dumbbell, grad: "from-amber-50 to-rose-100" },
            { to: "/heart-risk", title: "Heart Risk", desc: "Symptom checker & alerts", icon: AlertTriangle, grad: "from-rose-100 to-red-50" },
            { to: "/sos", title: "SOS Emergency", desc: "Instant help, one tap away", icon: Siren, grad: "from-red-100 to-rose-50" },
          ].map((p) => (
            <Link key={p.to} to={p.to} className="group">
              <div className={`relative h-full rounded-3xl bg-gradient-to-br ${p.grad} dark:from-card dark:to-muted border border-border/60 p-6 shadow-card hover:-translate-y-1 hover:shadow-glow transition-all duration-300`}>
                <div className="h-12 w-12 rounded-2xl bg-white/70 dark:bg-background/40 grid place-items-center mb-3 shadow-sm">
                  <p.icon className="h-6 w-6 text-primary"/>
                </div>
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 inline-flex items-center text-sm text-primary font-medium">
                  Open <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1"/>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Weekly Activity</h3>
            <span className="text-xs text-muted-foreground">Steps</span>
          </div>
          <div className="flex items-end gap-3 h-40">
            {[60, 80, 45, 95, 70, 88, 78].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full rounded-t-xl bg-gradient-primary transition-all hover:opacity-80" style={{ height: `${v}%` }}/>
                <span className="text-xs text-muted-foreground">{["M","T","W","T","F","S","S"][i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card space-y-4">
          <h3 className="font-semibold">Today's insights</h3>
          {[
            { icon: Footprints, text: "You're 1,200 steps from your goal — a short walk does it." },
            { icon: Droplet, text: "Drink 2 more glasses of water before evening." },
            { icon: Heart, text: "Resting HR trending lower this week. Great work!" },
          ].map((t, i) => (
            <div key={i} className="flex gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary/10 grid place-items-center shrink-0"><t.icon className="h-4 w-4 text-primary"/></div>
              <p className="text-sm text-muted-foreground">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, unit, tone = "primary", progress, pulse, children }: any) {
  const tones: any = {
    primary: "bg-primary/10 text-primary",
    emerald: "bg-emerald-500/15 text-emerald-600",
    sky: "bg-sky-500/15 text-sky-600",
    violet: "bg-violet-500/15 text-violet-600",
  };
  return (
    <div className="rounded-3xl bg-gradient-card border border-border/60 p-5 shadow-card hover:shadow-soft transition">
      <div className="flex items-center justify-between">
        <div className={`h-10 w-10 rounded-2xl grid place-items-center ${tones[tone]}`}>
          <Icon className={`h-5 w-5 ${pulse ? "animate-pulse-heart fill-current" : ""}`}/>
        </div>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <p className="text-2xl font-bold">{value}</p>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
      {progress != null && (
        <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
          <div className={`h-full rounded-full ${tone === "emerald" ? "bg-emerald-500" : tone === "sky" ? "bg-sky-500" : tone === "violet" ? "bg-violet-500" : "bg-primary"}`} style={{ width: `${progress}%` }}/>
        </div>
      )}
      {children}
    </div>
  );
}
