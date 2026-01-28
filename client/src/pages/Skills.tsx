import { motion } from "framer-motion";
import { Scene } from "@/components/Scene";
import { SectionHeader } from "@/components/SectionHeader";

const skillCategories = [
  {
    title: "Frontend Core",
    skills: ["React", "TypeScript", "TailwindCSS", "Next.js", "Framer Motion", "Three.js"]
  },
  {
    title: "Backend Ops",
    skills: ["Node.js", "PostgreSQL", "GraphQL", "Redis", "Docker", "AWS"]
  },
  {
    title: "Design Tools",
    skills: ["Figma", "Blender", "Adobe CC", "Prototyping", "UI Systems"]
  }
];

export default function Skills() {
  return (
    <div className="min-h-screen pt-24 pb-20 relative">
      <Scene />
      <div className="container mx-auto px-4">
        <SectionHeader title="CAPABILITIES" subtitle="TECH STACK" />

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, idx) => (
            <SkillColumn key={idx} category={category} index={idx} />
          ))}
        </div>

        {/* Decorative Radar Chart Visualization Placeholder */}
        <div className="mt-20 flex justify-center">
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.5 }}
                className="w-64 h-64 rounded-full border border-white/10 relative flex items-center justify-center animate-[spin_10s_linear_infinite]"
            >
                <div className="absolute inset-0 rounded-full border border-primary/20 scale-75" />
                <div className="absolute inset-0 rounded-full border border-secondary/20 scale-50" />
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent rotate-0" />
                <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent rotate-90" />
            </motion.div>
        </div>
      </div>
    </div>
  );
}

function SkillColumn({ category, index }: { category: typeof skillCategories[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      className="space-y-4"
    >
      <h3 className="text-xl font-display font-bold text-center text-secondary mb-6 relative inline-block w-full">
        {category.title}
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary/50 rounded-full" />
      </h3>
      
      <div className="space-y-3">
        {category.skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: (index * 0.2) + (i * 0.1) }}
            className="group"
          >
            <div className="glass-panel px-4 py-3 rounded-lg border-l-2 border-l-transparent hover:border-l-primary transition-all duration-300 flex items-center justify-between group-hover:translate-x-1">
              <span className="font-mono text-sm text-muted-foreground group-hover:text-white transition-colors">
                {skill}
              </span>
              <div className="w-1 h-1 bg-white/10 rounded-full group-hover:bg-accent transition-colors shadow-[0_0_5px_theme('colors.accent.DEFAULT')] opacity-0 group-hover:opacity-100" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
