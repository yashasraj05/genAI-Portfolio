import { resumeData } from "@/data/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-12 text-center">Get In Touch</h2>

                <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                    <div>
                        <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Email</p>
                                    <a href={`mailto:${resumeData.personalInfo.email}`} className="font-medium hover:text-primary transition-colors">
                                        {resumeData.personalInfo.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Phone</p>
                                    <a href={`tel:${resumeData.personalInfo.phone}`} className="font-medium hover:text-primary transition-colors">
                                        {resumeData.personalInfo.phone}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h3 className="text-xl font-semibold mb-6">Connect</h3>
                            <div className="flex gap-4">
                                {resumeData.personalInfo.socials.map((social) => (
                                    <Button key={social.name} variant="outline" size="icon" asChild>
                                        <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                                            <social.icon className="h-5 w-5" />
                                        </a>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Send a Message</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Input placeholder="First Name" />
                                    </div>
                                    <div className="space-y-2">
                                        <Input placeholder="Last Name" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Input type="email" placeholder="Email Address" />
                                </div>
                                <div className="space-y-2">
                                    <Textarea placeholder="Your Message" className="min-h-[120px]" />
                                </div>
                                <Button type="submit" className="w-full">
                                    Send Message <Send className="ml-2 h-4 w-4" />
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
