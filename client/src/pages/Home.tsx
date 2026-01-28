import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Terminal, Code2, Cpu } from "lucide-react";
import { HeroScene } from "@/components/Scene";
import { GlitchText } from "@/components/GlitchText";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background 3D Scene */}
      <HeroScene />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 cyber-grid -z-20 opacity-30" />

      {/* Main Content */}
      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center pt-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            System Online
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-tight tracking-tighter">
            BUILDING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient bg-[length:200%_auto]">
              THE FUTURE
            </span>
          </h1>

          <div className="h-16 text-lg md:text-xl text-muted-foreground max-w-lg">
            <GlitchText 
              sequence={[
                "Full Stack Developer",
                2000,
                "Creative Technologist",
                2000,
                "UI/UX Designer",
                2000,
                "Cyberpunk Enthusiast",
                2000
              ]} 
            />
          </div>

          <p className="text-lg text-muted-foreground/80 max-w-xl leading-relaxed">
            I craft immersive digital experiences that merge clean code with stunning visuals. 
            Step into my digital workspace.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/contact">
              <Button 
                size="lg" 
                className="group relative bg-primary hover:bg-primary/90 text-white font-display uppercase tracking-widest overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Initialize Project <ArrowRight className="w-4 h-4" />
                </span>
              </Button>
            </Link>
            
            <Link href="/experience">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/20 text-white hover:bg-white/5 font-display uppercase tracking-widest"
              >
                View Protocol
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating Cards / Decorative Elements */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block h-[500px]"
        >
            {/* These would be 3D elements in a real production app, simulated with CSS for now */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-dashed border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
            
            {/* Floating Tech Cards */}
            <FloatingCard 
              icon={<Terminal className="w-6 h-6 text-secondary" />} 
              label="Backend Systems"
              delay={0}
              className="top-20 right-20"
            />
            <FloatingCard 
              icon={<Code2 className="w-6 h-6 text-primary" />} 
              label="Frontend Magic"
              delay={1}
              className="bottom-32 left-10"
            />
            <FloatingCard 
              icon={<Cpu className="w-6 h-6 text-accent" />} 
              label="AI Integration"
              delay={2}
              className="top-1/2 right-0"
            />
        </motion.div>
      </div>
    </div>
  );
}

function FloatingCard({ icon, label, delay, className }: { icon: React.ReactNode, label: string, delay: number, className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute p-4 glass-panel rounded-xl flex items-center gap-3 w-max ${className}`}
    >
      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
        {icon}
      </div>
      <span className="font-mono text-sm tracking-wide">{label}</span>
    </motion.div>
  );
}
