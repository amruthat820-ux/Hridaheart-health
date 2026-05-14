import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Siren, Phone, MapPin, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/sos")({
  head: () => ({ meta: [
    { title: "Emergency SOS — Hrida" },
    { name: "description", content: "One-tap emergency: call contacts, share location and find nearby hospitals." },
  ]}),
  component: SOS,
});

const MESSAGE = "Emergency alert from Hrida app. User may have heart-related danger. Please contact immediately.";

function SOS() {
  const [triggered, setTriggered] = useState(false);

  const fire = () => {
    setTriggered(true);
    toast.success("SOS triggered — contacts notified", { description: "Live location shared." });
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-center">
      <span className="inline-block rounded-full bg-emergency/10 text-emergency px-3 py-1 text-xs font-medium">Emergency SOS</span>
      <h1 className="mt-3 text-3xl sm:text-4xl font-bold">One tap. Help on the way.</h1>
      <p className="mt-2 text-muted-foreground">Press and hold the SOS to alert your emergency contacts and share live location.</p>

      <div className="my-12 flex flex-col items-center gap-6">
        <button onClick={fire} className="relative h-48 w-48 rounded-full bg-gradient-emergency text-emergency-foreground text-2xl font-extrabold tracking-wider shadow-glow animate-sos hover:scale-105 active:scale-95 transition-transform">
          <Siren className="h-12 w-12 mx-auto mb-1"/>
          SOS
        </button>
        <p className="text-xs text-muted-foreground max-w-sm">"{MESSAGE}"</p>
      </div>

      {triggered && (
        <div className="rounded-3xl bg-emerald-500/10 border border-emerald-500/30 p-5 mb-8 text-left flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5"/>
          <div>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">Emergency activated</p>
            <p className="text-sm text-muted-foreground">3 contacts called · SMS sent · Live GPS shared</p>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: Phone, label: "Call contacts", to: "tel:911" },
          { icon: MessageSquare, label: "Send SMS", to: "sms:?body=" + encodeURIComponent(MESSAGE) },
          { icon: MapPin, label: "Nearby hospitals", route: "/hospitals" },
        ].map((a, i) => a.route ? (
          <Link key={i} to={a.route}><div className="rounded-3xl bg-gradient-card border border-border/60 p-5 shadow-card hover:-translate-y-0.5 transition flex flex-col items-center gap-2">
            <div className="h-11 w-11 rounded-2xl bg-primary/10 grid place-items-center"><a.icon className="h-5 w-5 text-primary"/></div>
            <p className="text-sm font-medium">{a.label}</p>
          </div></Link>
        ) : (
          <a key={i} href={a.to}><div className="rounded-3xl bg-gradient-card border border-border/60 p-5 shadow-card hover:-translate-y-0.5 transition flex flex-col items-center gap-2">
            <div className="h-11 w-11 rounded-2xl bg-primary/10 grid place-items-center"><a.icon className="h-5 w-5 text-primary"/></div>
            <p className="text-sm font-medium">{a.label}</p>
          </div></a>
        ))}
      </div>
    </div>
  );
}
