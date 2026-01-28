import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateMessage } from "@/hooks/use-messages";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { Scene } from "@/components/Scene";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, Send, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const { mutate, isPending } = useCreateMessage();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 relative">
      <Scene />
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHeader title="CONTACT" subtitle="ESTABLISH CONNECTION" />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass-panel p-8 rounded-2xl space-y-6">
              <h3 className="text-2xl font-display font-bold">Transmission Details</h3>
              <p className="text-muted-foreground">
                Currently accepting new projects and collaborations. Send a signal and I'll respond within 24 hours.
              </p>

              <div className="space-y-4 pt-4">
                <ContactItem icon={<Mail className="w-5 h-5" />} label="Email" value="hello@devos.tech" />
                <ContactItem icon={<Phone className="w-5 h-5" />} label="Signal" value="+1 (555) 012-3456" />
                <ContactItem icon={<MapPin className="w-5 h-5" />} label="Base" value="San Francisco, CA" />
              </div>
            </div>

            {/* Decorative Map Graphic Placeholder */}
            <div className="glass-panel h-64 rounded-2xl relative overflow-hidden flex items-center justify-center bg-black/40">
                <div className="absolute inset-0 cyber-grid opacity-20" />
                <div className="w-32 h-32 rounded-full border border-primary/30 animate-ping absolute" />
                <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_theme('colors.primary.DEFAULT')]" />
                <span className="absolute mt-8 font-mono text-xs text-primary">LOCATING SIGNAL...</span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-panel p-8 rounded-2xl border-t-2 border-t-primary/50"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Identity</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Doe" 
                            className="bg-black/20 border-white/10 focus:border-primary/50 focus:ring-primary/20 h-12" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Frequency (Email)</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="john@example.com" 
                            className="bg-black/20 border-white/10 focus:border-primary/50 focus:ring-primary/20 h-12" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Topic</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Project Inquiry" 
                          className="bg-black/20 border-white/10 focus:border-primary/50 focus:ring-primary/20 h-12" 
                          value={field.value || ''} 
                          onChange={field.onChange}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Transmission</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Your message..." 
                          className="min-h-[150px] bg-black/20 border-white/10 focus:border-primary/50 focus:ring-primary/20 resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity font-display font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  {isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-white animate-bounce" />
                      Transmitting...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Transmission <Send className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors group">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:text-white group-hover:bg-primary transition-all shadow-[0_0_10px_rgba(168,85,247,0.1)] group-hover:shadow-[0_0_15px_theme('colors.primary.DEFAULT')]">
        {icon}
      </div>
      <div>
        <div className="text-xs font-mono text-muted-foreground uppercase">{label}</div>
        <div className="text-white font-medium">{value}</div>
      </div>
    </div>
  );
}
