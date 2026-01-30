import { resumeData } from "@/data/resume";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {resumeData.projects.map((project, index) => (
                        <Card key={index} className="flex flex-col">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                                        <CardDescription>{project.year}</CardDescription>
                                    </div>
                                    {/* Placeholder for project link if available */}
                                    {/* <Button variant="ghost" size="icon">
                      <ArrowUpRight className="h-4 w-4" />
                   </Button> */}
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-muted-foreground mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tools.map((tool) => (
                                        <Badge key={tool} variant="outline">{tool}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                            <CardFooter className="pt-4 border-t">
                                {/* Can add links here if user provides them */}
                                <Button variant="link" className="px-0">View Details</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
