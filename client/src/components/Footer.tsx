import { resumeData } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="py-8 bg-muted/30 border-t">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} {resumeData.personalInfo.name}. All rights reserved.</p>
        <p className="text-sm mt-2">Built with React, Tailwind CSS, and Shadcn UI</p>
      </div>
    </footer>
  );
}
