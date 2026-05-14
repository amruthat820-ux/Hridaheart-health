import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Hrida" },
    { name: "description", content: "Get in touch with the Hrida heart-care team." },
  ]}),
  component: Contact,
});

function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="text-center mb-10 animate-fade-up">
        <span className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">Contact us</span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold">We're here, around the clock</h1>
        <p className="mt-2 text-muted-foreground">Questions, feedback, or partnerships — drop us a line.</p>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-3">
          {[
            { icon: Phone, label: "Call us", value: "+1 (800) HRIDA-911" },
            { icon: Mail, label: "Email", value: "care@hrida.health" },
            { icon: MapPin, label: "HQ", value: "Global · Remote-first" },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl bg-gradient-card border border-border/60 p-5 shadow-card flex gap-3 items-start">
              <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center"><c.icon className="h-5 w-5 text-primary"/></div>
              <div>
                <p className="text-xs text-muted-foreground">{c.label}</p>
                <p className="font-semibold">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent!"); }}
          className="lg:col-span-2 rounded-3xl bg-gradient-card border border-border/60 p-6 shadow-card space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label className="text-sm">Your name</Label><Input className="mt-1.5 rounded-xl" placeholder="Jane Doe" required/></div>
            <div><Label className="text-sm">Email</Label><Input type="email" className="mt-1.5 rounded-xl" placeholder="you@hrida.health" required/></div>
          </div>
          <div><Label className="text-sm">Subject</Label><Input className="mt-1.5 rounded-xl" placeholder="How can we help?" required/></div>
          <div><Label className="text-sm">Message</Label><Textarea className="mt-1.5 rounded-xl min-h-32" placeholder="Tell us more..." required/></div>
          <Button type="submit" className="rounded-full bg-gradient-primary gap-2"><Send className="h-4 w-4"/> Send message</Button>
        </form>
      </div>
    </div>
  );
}
