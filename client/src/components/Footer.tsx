import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-8 mt-20 border-t border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-muted-foreground font-mono">
          © {new Date().getFullYear()} DEV.OS // ALL SYSTEMS OPERATIONAL
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary hover:text-glow transition-all duration-300">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-secondary hover:text-glow transition-all duration-300">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent hover:text-glow transition-all duration-300">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="/contact" className="text-muted-foreground hover:text-white hover:text-glow transition-all duration-300">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
