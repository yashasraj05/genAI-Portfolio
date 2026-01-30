import { resumeData } from "@/data/resume";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Skills() {
    const skillCategories = [
        { name: "Programming", skills: resumeData.skills.programming },
        { name: "Machine Learning / AI", skills: resumeData.skills.ml_ai },
        { name: "Databases & Tools", skills: resumeData.skills.databases_tools },
        { name: "Web Development", skills: [...resumeData.skills.frontend, ...resumeData.skills.backend] },
        { name: "Soft Skills", skills: resumeData.skills.soft_skills },
    ];

    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category) => (
                        <Card key={category.name} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <CardTitle className="text-lg">{category.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <Badge key={skill} variant="secondary">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
