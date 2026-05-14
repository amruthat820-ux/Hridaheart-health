import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Activity, Heart, Cigarette, Wine, Dumbbell, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/assessment")({
  head: () => ({ meta: [
    { title: "Health Assessment — Hrida" },
    { name: "description", content: "Multi-step health questionnaire to personalize your heart safety plan." },
  ]}),
  component: Assessment,
});

const steps = [
  { title: "About You", icon: User, fields: ["Name", "Age", "Gender"] },
  { title: "Body Metrics", icon: Activity, fields: ["Height (cm)", "Weight (kg)", "Blood Pressure"] },
  { title: "Lifestyle", icon: Dumbbell, fields: ["Smoking Habit", "Alcohol Habit", "Exercise Routine"] },
  { title: "Heart History", icon: Heart, fields: ["Heart History"] },
] as const;

function Assessment() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const progress = ((step + 1) / steps.length) * 100;
  const S = steps[step];

  if (done) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center animate-fade-up">
        <div className="inline-flex h-16 w-16 rounded-full bg-emerald-500/15 items-center justify-center mb-4">
          <CheckCircle2 className="h-8 w-8 text-emerald-600"/>
        </div>
        <h1 className="text-2xl font-bold">Assessment complete</h1>
        <p className="text-muted-foreground mt-2">Your personalized wellness plan is ready.</p>
        <Link to="/dashboard"><Button className="mt-6 rounded-full bg-gradient-primary">View Dashboard</Button></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium">Step {step + 1} of {steps.length}</p>
          <p className="text-sm text-muted-foreground">{Math.round(progress)}%</p>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-gradient-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-card border border-border/60 shadow-card p-8 animate-fade-up">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 grid place-items-center"><S.icon className="h-6 w-6 text-primary"/></div>
          <div>
            <h2 className="text-xl font-bold">{S.title}</h2>
            <p className="text-xs text-muted-foreground">Quick and confidential</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {S.fields.map((f) => (
            <div key={f} className={S.fields.length === 1 ? "sm:col-span-2" : ""}>
              <Label className="text-sm">{f}</Label>
              <Input placeholder={f} className="mt-1.5 rounded-xl" />
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-8">
          <Button variant="outline" className="rounded-full" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ArrowLeft className="h-4 w-4 mr-1.5"/>Back
          </Button>
          {step < steps.length - 1 ? (
            <Button className="rounded-full bg-gradient-primary" onClick={() => setStep(step + 1)}>
              Continue<ArrowRight className="h-4 w-4 ml-1.5"/>
            </Button>
          ) : (
            <Button className="rounded-full bg-gradient-primary" onClick={() => setDone(true)}>Finish</Button>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mt-6">
        {steps.map((s, i) => (
          <div key={i} className={`h-1.5 w-8 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-muted"}`}/>
        ))}
      </div>
    </div>
  );
}
