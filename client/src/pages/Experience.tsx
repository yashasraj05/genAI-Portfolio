import { motion } from "framer-motion";
import { Scene } from "@/components/Scene";
import { SectionHeader } from "@/components/SectionHeader";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Neon Dashboard",
    description: "A futuristic analytics dashboard built for high-frequency trading platforms. Features real-time WebSocket data visualization.",
    tags: ["React", "D3.js", "WebSockets", "Tailwind"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Data visualization dashboard
    links: { demo: "#", github: "#" }
  },
  {
    title: "Cyber Commerce",
    description: "Headless e-commerce solution with 3D product configurators and AI-driven recommendations.",
    tags: ["Next.js", "Three.js", "Shopify API", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80", // Abstract digital geometric shapes
    links: { demo: "#", github: "#" }
  },
  {
    title: "AI Chat Interface",
    description: "Generative AI chat interface with streaming responses, code syntax highlighting, and voice input.",
    tags: ["OpenAI", "React", "Node.js", "Redis"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", // AI/tech abstract background
    links: { demo: "#", github: "#" }
  }
];

export default function Experience() {
  return (
    <div className="min-h-screen pt-24 pb-20 relative">
      <Scene />
      <div className="container mx-auto px-4">
        <SectionHeader title="EXPERIENCE" subtitle="PROJECT ARCHIVES" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass-panel rounded-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Descriptive alt text for Unsplash image */}
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        
        {/* Overlay Links */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 backdrop-blur-sm">
          <Button size="icon" variant="outline" className="rounded-full hover:bg-primary hover:text-white border-white/20">
            <ExternalLink className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="outline" className="rounded-full hover:bg-white hover:text-black border-white/20">
            <Github className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-display font-bold mb-2 text-white group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-6 flex-1 leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span 
              key={tag} 
              className="px-2 py-1 text-[10px] uppercase tracking-wider font-mono rounded bg-white/5 border border-white/10 text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      {/* Neon Border Effect on Hover */}
      <div className="absolute inset-0 border border-transparent group-hover:border-primary/50 rounded-2xl transition-colors duration-300 pointer-events-none" />
    </motion.div>
  );
}
