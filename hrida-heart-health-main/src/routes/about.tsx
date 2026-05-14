import { createFileRoute } from "@tanstack/react-router";
import { Heart, Shield, Users, Award } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Hrida — Heart Safety Platform" },
    { name: "description", content: "Hrida is a premium healthcare platform built around heart safety, emergency response, and daily wellness." },
  ]}),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="text-center mb-14 animate-fade-up">
        <span className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">About Hrida</span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">A calmer way to care for your heart</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Hrida combines premium design with proven medical principles to help you monitor wellness, assess risk, and respond to emergencies — all in one place.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {[
          { icon: Heart, title: "Heart-first design", desc: "Every screen is built around the moments that matter most for cardiac wellbeing." },
          { icon: Shield, title: "Privacy by default", desc: "Your health data is encrypted, anonymized, and yours alone." },
          { icon: Users, title: "Family-aware", desc: "Loop in trusted contacts so help is one tap away." },
          { icon: Award, title: "Clinically-informed", desc: "Guidance reviewed by cardiologists and emergency response specialists." },
        ].map((c, i) => (
          <div key={i} className="rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 grid place-items-center mb-3"><c.icon className="h-6 w-6 text-primary"/></div>
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
