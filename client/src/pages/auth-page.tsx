import { useState } from "react";
import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pill } from "lucide-react";

export default function AuthPage() {
  const [location, setLocation] = useLocation();
  const { login, signup, currentUser } = useStore();
  
  // Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  // Signup State
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  if (currentUser) {
    setLocation(currentUser.role === 'admin' ? '/admin' : '/');
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(loginEmail, loginPassword);
    if (success) {
       // redirect handled by effect or manual check next render, but immediate is better
       // Checking role inside store is hard here without refetching, so rely on the redirect above
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    signup(signupName, signupEmail, signupPassword);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Visual Side */}
      <div className="hidden lg:flex flex-col bg-muted/30 p-10 text-primary-foreground relative overflow-hidden">
         <div className="absolute inset-0 bg-primary/90 z-0" />
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 z-0 mix-blend-overlay" />
         
         <div className="relative z-10 flex items-center gap-2 font-bold text-2xl text-white mb-20">
             <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                <Pill className="h-6 w-6" />
             </div>
             MediCare
         </div>

         <div className="relative z-10 mt-auto">
            <blockquote className="space-y-2">
              <p className="text-2xl font-medium leading-relaxed">
                "MediCare has completely transformed how I manage my family's prescriptions. The delivery is always on time and the service is impeccable."
              </p>
              <footer className="text-primary-foreground/80 font-medium">
                — Sofia Davis, Verified Customer
              </footer>
            </blockquote>
         </div>
      </div>

      {/* Form Side */}
      <div className="flex items-center justify-center p-4 sm:p-8 bg-background">
        <div className="w-full max-w-md space-y-6">
           <div className="text-center lg:text-left space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
              <p className="text-muted-foreground">Enter your details to access your account.</p>
           </div>

           <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="user@medicare.com" 
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Sign In</Button>
                <div className="text-center text-xs text-muted-foreground mt-4">
                   Try <b>admin@medicare.com / admin</b> for Admin access<br/>
                   Try <b>user@medicare.com / user</b> for User access
                </div>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input 
                    id="signup-email" 
                    type="email" 
                    placeholder="john@example.com" 
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input 
                    id="signup-password" 
                    type="password" 
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Create Account</Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
