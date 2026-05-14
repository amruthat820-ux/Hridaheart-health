import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Shield, Siren, Sparkles, MapPin, ArrowRight, Stethoscope, Brain, TrendingUp } from "lucide-react";
import { EcgLine } from "@/components/hrida/EcgLine";
import heroImg from "@/assets/hero-health.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hrida — Your Heart Safety Companion" },
      { name: "description", content: "Smart heart healthcare, emergency safety, and wellness monitoring in one premium platform." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-40 -right-32 h-96 w-96 rounded-full bg-soft-red/30 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="font-medium">Premium Heart Care · Trusted by 50k+</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              <span className="text-gradient-primary">Hrida</span> — Your Heart<br/>Safety Companion
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Smart heart healthcare, emergency safety, and wellness monitoring in one beautifully designed platform.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/auth">
                <Button size="lg" className="rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90 gap-2">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/sos">
                <Button size="lg" variant="outline" className="rounded-full border-emergency text-emergency hover:bg-emergency hover:text-emergency-foreground gap-2">
                  <Siren className="h-4 w-4" /> Emergency SOS
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-primary"/> HIPAA-grade security</div>
              <div className="flex items-center gap-2"><Activity className="h-4 w-4 text-primary"/> 24/7 monitoring</div>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="relative rounded-3xl overflow-hidden shadow-soft">
              <img src={heroImg} alt="Heart wellness" width={1280} height={1024} className="w-full h-auto" />
            </div>
            {/* Floating cards */}
            <div className="absolute -left-4 top-10 glass rounded-2xl p-4 shadow-card animate-float w-48">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/15 grid place-items-center">
                  <Heart className="h-5 w-5 text-primary animate-pulse-heart fill-primary"/>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Heart Rate</p>
                  <p className="font-bold">72 <span className="text-xs font-normal">bpm</span></p>
                </div>
              </div>
              <div className="mt-2 h-8 text-primary"><EcgLine className="w-full h-full" /></div>
            </div>
            <div className="absolute -right-4 bottom-12 glass rounded-2xl p-4 shadow-card animate-float [animation-delay:1.5s] w-52">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-500/15 grid place-items-center">
                  <TrendingUp className="h-5 w-5 text-emerald-600"/>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Wellness Score</p>
                  <p className="font-bold">92<span className="text-xs font-normal">/100</span></p>
                </div>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full w-[92%] bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Everything your heart needs</h2>
          <p className="mt-3 text-muted-foreground">A complete healthcare ecosystem designed around your safety and wellness.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Stethoscope, title: "Health Assessment", desc: "Personalized risk profiling in minutes.", to: "/assessment" },
            { icon: Activity, title: "Wellness Dashboard", desc: "Real-time vitals & progress tracking.", to: "/dashboard" },
            { icon: Brain, title: "Smart Insights", desc: "AI-powered daily recommendations.", to: "/dashboard" },
            { icon: MapPin, title: "Nearby Hospitals", desc: "Find care fast, with one tap.", to: "/hospitals" },
          ].map((f, i) => (
            <Link key={i} to={f.to} className="group">
              <div className="h-full rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 grid place-items-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 lg:p-16 text-primary-foreground shadow-glow">
          <div className="absolute inset-0 opacity-20 text-white">
            <EcgLine className="w-full h-full" />
          </div>
          <div className="relative grid lg:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold">Start protecting your heart today</h2>
              <p className="mt-3 opacity-90 max-w-md">Join thousands who trust Hrida for daily wellness and life-saving emergency response.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/auth"><Button size="lg" className="rounded-full bg-white text-primary hover:bg-white/90">Create free account</Button></Link>
              <Link to="/dashboard"><Button size="lg" variant="outline" className="rounded-full border-white/40 text-white bg-white/10 hover:bg-white/20">Explore Dashboard</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
