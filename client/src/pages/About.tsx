import { motion } from "framer-motion";
import { Scene } from "@/components/Scene";
import { SectionHeader } from "@/components/SectionHeader";
import { User, Calendar, MapPin, Coffee } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20 relative">
      <Scene />
      <div className="container mx-auto px-4">
        <SectionHeader title="ABOUT ME" subtitle="PERSONAL DATA" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-2xl font-display font-bold mb-4 flex items-center gap-3">
                <User className="text-primary" />
                Who Am I?
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm a digital architect obsessed with creating interfaces that feel alive. 
                Currently based in the digital void (but physically reachable), I specialize 
                in building scalable, performant web applications with a focus on immersive user experiences.
              </p>
              
              <div className="grid grid-cols-2 gap-4 font-mono text-sm">
                <div className="flex items-center gap-2 text-white/80">
                  <MapPin className="w-4 h-4 text-secondary" />
                  San Francisco, CA
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Calendar className="w-4 h-4 text-secondary" />
                  Available for Hire
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Coffee className="w-4 h-4 text-secondary" />
                  Coffee Fueled
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <StatCard number="5+" label="Years XP" delay={0.1} />
              <StatCard number="50+" label="Projects" delay={0.2} />
              <StatCard number="100%" label="Commitment" delay={0.3} />
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-display font-bold mb-8 text-center lg:text-left">
              Timeline Protocol
            </h3>
            
            <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
              <TimelineItem 
                year="2024"
                title="Senior Frontend Engineer"
                company="TechCorp Inc."
                description="Leading the frontend architecture for next-gen AI interfaces."
              />
              <TimelineItem 
                year="2022"
                title="Full Stack Developer"
                company="Creative Agency"
                description="Built award-winning promotional sites for major brands."
              />
              <TimelineItem 
                year="2020"
                title="Junior Developer"
                company="StartUp Ltd."
                description="Kickstarted the journey working on React Native mobile apps."
              />
              <TimelineItem 
                year="2018"
                title="Hello World"
                company="University"
                description="Computer Science degree. The origin story begins."
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ number, label, delay }: { number: string, label: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-4 rounded-xl text-center hover:border-primary/50 transition-colors"
    >
      <div className="text-3xl font-display font-bold text-white mb-1">{number}</div>
      <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">{label}</div>
    </motion.div>
  );
}

function TimelineItem({ year, title, company, description }: { year: string, title: string, company: string, description: string }) {
  return (
    <div className="relative pl-12 group">
      <div className="absolute left-[11px] top-1.5 w-[18px] h-[18px] rounded-full border-4 border-background bg-muted group-hover:bg-primary transition-colors duration-300 z-10 shadow-[0_0_0_4px_rgba(0,0,0,0.5)]" />
      
      <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-1">
        <span className="font-mono text-primary text-sm font-bold">{year}</span>
        <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{title}</h4>
      </div>
      
      <div className="text-sm font-mono text-secondary mb-2 uppercase tracking-wide">{company}</div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
