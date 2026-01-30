import { resumeData } from "@/data/resume";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center pt-16">
            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-block px-3 py-1 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
                        Available for Opportunities
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        Hi, I'm <span className="text-primary">{resumeData.personalInfo.name}</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance">
                        {resumeData.personalInfo.summary}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="rounded-full" asChild>
                            <a href="#contact">
                                Contact Me <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                        <Button size="lg" variant="outline" className="rounded-full" asChild>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                                Download Resume <Download className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="aspect-square rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl absolute inset-0 -z-10" />
                    {/* Placeholder for a 3D model or profile image */}
                    <div className="bg-card/50 backdrop-blur-sm border rounded-2xl p-8 shadow-2xl">
                        <div className="text-9xl font-bold opacity-5 text-center leading-none select-none">
                            AI
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                AI & ML
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
