import { motion } from "framer-motion";
import { Shield, Eye, Lock, Zap, CheckCircle2, Phone, Globe, Heart, Users, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import creatorPortrait from "@assets/stock_images/portrait_of_a_woman__637ec8f7.jpg";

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
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-black/5">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-foreground">CreatorGuard</span>
          </div>
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-muted-foreground">
            <a href="#how-it-works" className="hover:text-primary transition-colors">How We Help</a>
            <a href="#who-is-it-for" className="hover:text-primary transition-colors">Who We Protect</a>
            <a href="#why-us" className="hover:text-primary transition-colors">Our Story</a>
          </div>
          <Button className="bg-primary text-primary-foreground hover:opacity-90 font-semibold rounded-full px-6 shadow-sm">
            Protect My Work
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div 
              className="lg:w-3/5"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                <Heart className="w-4 h-4" />
                <span>Made for Creators, by People who Care</span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl lg:text-7xl font-heading font-bold leading-[1.1] mb-6 text-foreground">
                You Create. <br />
                <span className="italic text-primary">We Protect.</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                Don't let leaks steal your peace of mind. We handle the takedowns and monitoring so you can get back to what you love—creating.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:opacity-90 rounded-full text-lg px-8 h-14 shadow-lg shadow-primary/20">
                  Protect My Content
                </Button>
                <Button size="lg" variant="secondary" className="bg-white text-foreground hover:bg-secondary rounded-full text-lg px-8 h-14 border border-black/5 shadow-sm">
                  Let's Chat
                </Button>
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center">
                      <Users className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
                <span>Joined by 500+ creators this month</span>
              </motion.div>
            </motion.div>

            <motion.div 
              className="lg:w-2/5 relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative z-10 w-full max-w-sm mx-auto aspect-[4/5] organic-blob overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={creatorPortrait} 
                  alt="Happy Creator" 
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 organic-blob -z-10 animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary/50 organic-blob -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reassurance Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-heading font-bold mb-6">Built for your Peace of Mind</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Leaked content isn't just about money—it's about the stress of dealing with it. 
              We take that burden off your shoulders completely.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { icon: Eye, title: "We're Watching", desc: "We scan the corners of the web daily so you don't have to." },
              { icon: Zap, title: "We're Fast", desc: "Found it? We're on it. Takedowns started within 24 hours." },
              { icon: MessageCircle, title: "We're Human", desc: "Real people, real support. No bots, just help." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works - Storytelling style */}
      <section id="how-it-works" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <h2 className="text-4xl font-heading font-bold">How we have your back</h2>
              <div className="space-y-10">
                {[
                  { step: "01", title: "Ongoing Monitoring", desc: "We don't just do a one-time sweep. We keep a watchful eye 24/7." },
                  { step: "02", title: "Fast Enforcement", desc: "When we find stolen content, our proprietary system kicks in immediately." },
                  { step: "03", title: "Follow-through", desc: "We track every case until it's gone. No slips, no excuses." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-heading font-bold text-primary/20">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 lg:p-12 rounded-[2rem] shadow-xl border border-black/5 relative">
              <div className="absolute top-8 right-8 text-primary opacity-20">
                <Shield className="w-24 h-24" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Who We Protect</h3>
              <div className="space-y-4">
                {[
                  "Subscription-based creators",
                  "Adult content creators",
                  "Digital content sellers",
                  "Exclusive media producers"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-black/5">
                    <CheckCircle2 className="text-primary w-5 h-5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-muted-foreground italic">
                "If your income depends on exclusive content, we're built for you."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-40 h-40 bg-white organic-blob" />
              <div className="absolute bottom-10 right-10 w-60 h-60 bg-white organic-blob" />
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-heading font-bold mb-8 relative z-10">
              Get your <span className="italic">peace of mind</span> back.
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
              We take the stress of content protection off your plate so you can focus on growing your audience and protecting your income.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full text-lg px-10 py-7 h-auto font-bold shadow-xl">
                Protect My Content Today
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full text-lg px-10 py-7 h-auto">
                Talk to a Human First
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-black/5 bg-white text-muted-foreground">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <span className="font-heading font-bold text-foreground">CreatorGuard</span>
          </div>
          <div className="flex gap-10 text-sm">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
          </div>
          <p className="text-xs">&copy; 2026 CreatorGuard Protection. Proudly US-Based.</p>
        </div>
      </footer>
    </div>
  );
}
