import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, Mail, Lock, User, Phone, Heart } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Login or Register — Hrida" },
    { name: "description", content: "Access your Hrida account or create one in seconds." },
  ]}),
  component: Auth,
});

function Auth() {
  const [show, setShow] = useState(false);
  return (
    <div className="relative min-h-[80vh] bg-gradient-hero py-16 px-4">
      <div className="mx-auto max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-primary/10 items-center justify-center mb-3">
            <Heart className="h-7 w-7 text-primary fill-primary animate-pulse-heart"/>
          </div>
          <h1 className="text-2xl font-bold">Welcome to Hrida</h1>
          <p className="text-sm text-muted-foreground">Your heart safety, beautifully secured.</p>
        </div>

        <div className="rounded-3xl glass shadow-soft p-6 animate-fade-up">
          <Tabs defaultValue="login">
            <TabsList className="grid grid-cols-2 w-full rounded-full bg-muted">
              <TabsTrigger value="login" className="rounded-full">Login</TabsTrigger>
              <TabsTrigger value="register" className="rounded-full">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4 mt-5">
              <Field icon={Mail} label="Email" type="email" placeholder="you@hrida.health" />
              <PasswordField show={show} setShow={setShow} />
              <Button onClick={() => toast.success("Logged in (demo)")} className="w-full rounded-full bg-gradient-primary">Login</Button>
              <Divider />
              <SocialRow />
            </TabsContent>

            <TabsContent value="register" className="space-y-4 mt-5">
              <Field icon={User} label="Full Name" placeholder="Jane Doe" />
              <Field icon={Phone} label="Mobile Number" type="tel" placeholder="+1 555 000 0000" />
              <Field icon={Mail} label="Email Address" type="email" placeholder="you@hrida.health" />
              <PasswordField show={show} setShow={setShow} />
              <div className="pt-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground">SOS Contacts</Label>
                <div className="space-y-2 mt-2">
                  {[1, 2, 3].map((n) => (
                    <Field key={n} icon={Phone} label={`SOS Contact ${n}`} type="tel" placeholder="+1 555 000 0000" small />
                  ))}
                </div>
              </div>
              <Button onClick={() => toast.success("Account created (demo)")} className="w-full rounded-full bg-gradient-primary">Create Account</Button>
              <Divider />
              <SocialRow />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, type = "text", placeholder, small }: any) {
  return (
    <div className="space-y-1.5">
      {!small && <Label className="text-sm">{label}</Label>}
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input type={type} placeholder={small ? label : placeholder} className="pl-9 rounded-full bg-background/70" />
      </div>
    </div>
  );
}

function PasswordField({ show, setShow }: { show: boolean; setShow: (b: boolean) => void }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm">Password</Label>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input type={show ? "text" : "password"} placeholder="••••••••" className="pl-9 pr-10 rounded-full bg-background/70" />
        <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
          {show ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
        </button>
      </div>
    </div>
  );
}

function Divider() { return <div className="flex items-center gap-3 text-xs text-muted-foreground"><div className="h-px flex-1 bg-border"/>or continue with<div className="h-px flex-1 bg-border"/></div>; }

function SocialRow() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {["Google", "Apple", "Facebook"].map((s) => (
        <Button key={s} variant="outline" className="rounded-full">{s}</Button>
      ))}
    </div>
  );
}
