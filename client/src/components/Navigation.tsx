import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "XP" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-sm bg-background/50 border-b border-white/5">
      <Link href="/">
        <div className="font-display font-bold text-2xl tracking-tighter cursor-pointer group">
          <span className="text-primary group-hover:text-glow transition-all duration-300">DEV</span>
          <span className="text-foreground">.OS</span>
        </div>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            <div className="relative px-2 py-1 cursor-pointer font-mono text-sm uppercase tracking-widest hover:text-primary transition-colors">
              {location === link.href && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 right-0 bottom-0 h-0.5 bg-secondary shadow-[0_0_10px_var(--secondary)]"
                />
              )}
              {link.label}
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile Toggle */}
      <button 
        onClick={toggleMenu} 
        className="md:hidden text-foreground hover:text-primary transition-colors"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <div 
                className={`text-lg font-display uppercase tracking-wider ${location === link.href ? 'text-primary' : 'text-foreground'}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </div>
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
