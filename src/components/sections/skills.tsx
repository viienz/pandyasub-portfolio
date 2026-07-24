import { SectionHeading } from "../ui/section-heading";
import { FadeIn } from "../ui/fade-in";
import { Badge } from "../ui/badge";
import { Container } from "../ui/container";

const developmentSkills = [
  {
    category: "Languages",
    items: ["PHP", "Kotlin", "C#", "JavaScript"]
  },
  {
    category: "Frameworks",
    items: ["Jetpack Compose", "Bootstrap 5"]
  },
  {
    category: "Database & Backend",
    items: ["MySQL", "Firebase"]
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Android Studio", "Unity"]
  }
];

const testingSecuritySkills = [
  {
    category: "Methodology",
    items: [
      "Black Box Testing", "White Box Testing", "Unit Testing", 
      "Integration Testing", "Equivalence Partitioning", "Boundary Value Analysis"
    ]
  },
  {
    category: "Practice",
    items: ["Test Case Writing", "Bug Reporting"]
  },
  {
    category: "Tools",
    items: ["Playwright", "Postman", "K6"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-gunmetal-light/10">
      <Container>
        <FadeIn>
          <SectionHeading title="Skills & Tools" />
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mt-12">
          {/* Column 1 - Development */}
          <FadeIn delay={0.2} direction="up" className="space-y-8">
            <h3 className="text-2xl font-space font-bold text-terracotta border-b border-ivory/10 pb-4">
              Development
            </h3>
            <div className="flex flex-col gap-6">
              {developmentSkills.map((group) => (
                <div key={group.category} className="space-y-3">
                  <h4 className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-ivory/50 font-medium">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {group.items.map((skill) => (
                      <Badge key={skill} className="px-3.5 py-1.5 sm:px-4 text-[13px] sm:text-sm font-normal sm:font-medium">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          
          {/* Column 2 - Testing & Security */}
          <FadeIn delay={0.4} direction="up" className="space-y-8">
            <h3 className="text-2xl font-space font-bold text-terracotta border-b border-ivory/10 pb-4">
              Testing & Security
            </h3>
            <div className="flex flex-col gap-6">
              {testingSecuritySkills.map((group) => (
                <div key={group.category} className="space-y-3">
                  <h4 className="text-[11px] sm:text-xs uppercase tracking-[0.15em] text-ivory/50 font-medium">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {group.items.map((skill) => (
                      <Badge key={skill} className="px-3.5 py-1.5 sm:px-4 text-[13px] sm:text-sm font-normal sm:font-medium">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
