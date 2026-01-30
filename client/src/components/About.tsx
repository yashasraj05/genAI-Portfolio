import { resumeData } from "@/data/resume";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>

                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Bio</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {resumeData.personalInfo.summary}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            Education
                        </h3>
                        <div className="space-y-4">
                            {resumeData.education.map((edu, index) => (
                                <Card key={index}>
                                    <CardHeader>
                                        <CardTitle className="text-lg">{edu.school}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="font-medium text-primary">{edu.degree}</p>
                                        <p className="text-sm text-muted-foreground">{edu.year}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
