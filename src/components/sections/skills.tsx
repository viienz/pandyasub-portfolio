import { SectionHeading } from "../ui/section-heading";
import { FadeIn } from "../ui/fade-in";
import { Badge } from "../ui/badge";

const developmentSkills = [
  "PHP", "Kotlin", "C#", "JavaScript", 
  "Jetpack Compose", "Bootstrap 5", "MySQL", "Firebase"
];

const testingSecuritySkills = [
  "Black Box Testing", "Playwright", "Burp Suite", 
  "Digital Forensics", "Equivalence Partitioning", "Boundary Value Analysis"
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-gunmetal-light/10">
      <div className="container mx-auto px-6 max-w-6xl">
        <FadeIn>
          <SectionHeading title="Skills & Toolbox" />
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          <FadeIn delay={0.2} direction="up" className="space-y-6">
            <h3 className="text-2xl font-space font-bold text-terracotta border-b border-ivory/10 pb-4">
              Development
            </h3>
            <div className="flex flex-wrap gap-3">
              {developmentSkills.map((skill) => (
                <Badge key={skill} className="text-sm px-4 py-2">
                  {skill}
                </Badge>
              ))}
            </div>
          </FadeIn>
          
          <FadeIn delay={0.4} direction="up" className="space-y-6">
            <h3 className="text-2xl font-space font-bold text-terracotta border-b border-ivory/10 pb-4">
              Testing & Security
            </h3>
            <div className="flex flex-wrap gap-3">
              {testingSecuritySkills.map((skill) => (
                <Badge key={skill} className="text-sm px-4 py-2">
                  {skill}
                </Badge>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
