import { motion } from "framer-motion";
import { Shield, Eye, Lock, Zap, CheckCircle2, Phone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroBg from "@assets/generated_images/abstract_digital_security_network_background.png";
import shieldIcon from "@assets/generated_images/futuristic_shield_icon_glowing.png";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-heading font-bold text-xl tracking-tight">CreatorGuard</span>
          </div>
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-muted-foreground">
            <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
            <a href="#who-is-it-for" className="hover:text-primary transition-colors">Who It's For</a>
            <a href="#why-us" className="hover:text-primary transition-colors">Why Us</a>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium rounded-full px-6">
            Get Protected
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Security Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              className="lg:w-1/2"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                US-Based DMCA Protection
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-4xl lg:text-6xl font-heading font-bold leading-tight mb-6">
                Protect Your Content. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                  Protect Your Income.
                </span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                We help subscription creators remove stolen content and keep it off the internet with ongoing monitoring and fast, professional DMCA enforcement.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-base px-8 h-12">
                  Get Protected Now
                </Button>
                <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white rounded-full text-base px-8 h-12">
                  Schedule a Call
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative z-10 w-full max-w-md mx-auto aspect-square flex items-center justify-center">
                 <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
                 <img 
                   src={shieldIcon} 
                   alt="Secure Shield" 
                   className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(56,189,248,0.3)] animate-float"
                 />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20 bg-secondary/30 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Built for Creators Who Rely on Their Content</h2>
            <p className="text-muted-foreground text-lg">
              If your content has ever been leaked, reposted, or sold without your permission, this service is built for you. 
              We are a US-based DMCA takedown service focused on protecting subscription creators.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20">
                  <Globe className="text-red-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">The Problem</h3>
                  <p className="text-muted-foreground">
                    Creators shouldn’t have to spend their time chasing down stolen content across dozens of websites. 
                    Leaks happen. Reposts happen. But you shouldn't deal with them alone.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Shield className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">The Solution</h3>
                  <p className="text-muted-foreground">
                    We continuously monitor websites, forums, and social platforms. When infringement is detected, 
                    we use a proprietary enforcement workflow to track each case from detection through removal.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-card/50 p-8 rounded-2xl border border-white/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
               <h3 className="text-2xl font-bold mb-6 text-center">Our Process</h3>
               <div className="space-y-6">
                 {[
                   { icon: Eye, title: "Ongoing Monitoring", desc: "Actively scanning the internet for your content." },
                   { icon: Zap, title: "Rapid Detection", desc: "New infringements addressed within 24 hours." },
                   { icon: Lock, title: "Enforcement", desc: "Proprietary workflow from detection to removal." }
                 ].map((step, i) => (
                   <div key={i} className="flex items-center gap-4 bg-background/50 p-4 rounded-xl border border-white/5">
                     <step.icon className="w-5 h-5 text-primary" />
                     <div>
                       <h4 className="font-bold text-sm">{step.title}</h4>
                       <p className="text-xs text-muted-foreground">{step.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="how-it-works" className="py-20 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
             <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Comprehensive Protection</h2>
             <p className="text-muted-foreground">This is not a one-time cleanup. Protection is ongoing.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { 
                 title: "Ongoing Monitoring", 
                 desc: "We actively scan the internet for stolen, reposted, or redistributed content linked to your work.",
                 icon: Eye
               },
               { 
                 title: "Proprietary Workflow", 
                 desc: "Each infringement is tracked through our system from initial detection through complete removal.",
                 icon: Shield
               },
               { 
                 title: "DMCA Management", 
                 desc: "We handle the entire DMCA process on your behalf, including submissions and legal tracking.",
                 icon: Globe
               },
               { 
                 title: "24-Hour Guarantee", 
                 desc: "Any new infringement we detect is addressed within 24 hours. Speed protects your income.",
                 icon: Zap
               }
             ].map((feature, i) => (
               <Card key={i} className="bg-card/40 border-white/10 hover:border-primary/50 transition-colors group">
                 <CardContent className="p-6 pt-8">
                   <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                     <feature.icon className="w-6 h-6 text-primary" />
                   </div>
                   <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                   <p className="text-muted-foreground text-sm leading-relaxed">
                     {feature.desc}
                   </p>
                 </CardContent>
               </Card>
             ))}
          </div>
        </div>
      </section>

      {/* Audience & Trust */}
      <section id="who-is-it-for" className="py-20 bg-gradient-to-b from-transparent to-primary/5">
        <div className="container mx-auto px-6">
          <div className="bg-card border border-white/10 rounded-3xl p-8 lg:p-12 overflow-hidden relative">
            {/* Abstract bg element */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-6">Who This Is For</h2>
                <p className="text-muted-foreground mb-8">
                  If your income depends on exclusive content, this service is for you. We specialize in protecting:
                </p>
                <ul className="space-y-4">
                  {[
                    "Subscription-based creators",
                    "Adult content creators",
                    "Digital content sellers",
                    "Exclusive media producers"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-lg font-medium">
                      <CheckCircle2 className="text-primary w-5 h-5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-background/50 rounded-2xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6">Why Creators Choose Us</h3>
                <div className="grid gap-4">
                  {[
                    "US-based DMCA enforcement",
                    "Built specifically for subscription creators",
                    "Direct, human support",
                    "Fast response times"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-white/10">
                   <p className="text-sm text-muted-foreground mb-4">Need reassurance? We’re happy to hop on a call.</p>
                   <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 text-primary">
                     <Phone className="w-4 h-4 mr-2" />
                     Schedule a Consultation
                   </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 radial-gradient" />
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">Ready to Protect Your Content?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            We take the stress of content protection off your plate so you can focus on creating.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-lg px-10 py-6 h-auto shadow-[0_0_30px_-10px_rgba(56,189,248,0.5)]">
              Get Started Today
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 hover:text-white rounded-full text-lg px-10 py-6 h-auto">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-background text-sm text-muted-foreground">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary/50" />
            <span className="font-heading font-bold text-foreground">CreatorGuard</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          <p>&copy; 2025 CreatorGuard Protection. US-Based.</p>
        </div>
      </footer>
    </div>
  );
}
