import { SectionHeading } from "../ui/section-heading";
import { FadeIn } from "../ui/fade-in";
import { FaGraduationCap, FaAward, FaCertificate } from "react-icons/fa";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <FadeIn>
          <SectionHeading title="About Me" />
        </FadeIn>
        
        <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start mt-12">
          
          {/* Left Column: Photo */}
          <FadeIn delay={0.2} direction="right" className="w-full md:w-2/3 lg:w-5/12 flex justify-center lg:justify-start">
             <div className="relative w-full aspect-square max-w-[400px]">
                {/* Organic shape border/backdrop */}
                <div className="absolute inset-0 bg-terracotta rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-20 blur-2xl" />
                
                {/* Photo container with duotone effect */}
                <div className="absolute inset-4 rounded-2xl overflow-hidden border border-terracotta/30 bg-gunmetal-light relative group shadow-xl">
                  
                  {/* The actual image placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center font-space text-ivory/50">
                    Candid Photo Placeholder
                  </div>
                  
                  {/* Duotone Overlay Effect using blend mode */}
                  <div className="absolute inset-0 bg-terracotta mix-blend-color opacity-30 transition-opacity duration-500 group-hover:opacity-10" />
                  <div className="absolute inset-0 bg-gunmetal mix-blend-multiply opacity-50 transition-opacity duration-500 group-hover:opacity-20" />
                  
                </div>
             </div>
          </FadeIn>

          {/* Right Column: Text + Education */}
          <FadeIn delay={0.4} direction="up" className="w-full lg:w-7/12">
            
            {/* About Text */}
            <div className="prose prose-invert prose-lg max-w-none text-ivory/80 mb-12">
              <p className="leading-relaxed">
                I'm an Informatics student at Universitas Islam Indonesia (UII), Yogyakarta, with academic focus spanning software testing, digital forensics, and mobile/web development. My career direction leans toward QA and cybersecurity, with a long-term goal of becoming a SOC Analyst.
              </p>
            </div>

            {/* Education & Certifications */}
            <div>
              <h3 className="text-2xl font-space font-bold text-ivory mb-6 border-b border-ivory/10 pb-4">
                Education & Certifications
              </h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="mt-1 p-2.5 rounded-full bg-terracotta/10 text-terracotta shrink-0 border border-terracotta/20">
                    <FaGraduationCap size={16} />
                  </div>
                  <div>
                    <p className="text-ivory font-medium text-lg leading-tight">
                      Informatics | Universitas Islam Indonesia (UII)
                    </p>
                    <p className="text-ivory/60 text-sm mt-1.5 flex items-center gap-2">
                      <span>Yogyakarta</span>
                      <span className="w-1 h-1 rounded-full bg-terracotta/50" />
                      <span className="italic">in progress</span>
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="mt-1 p-2.5 rounded-full bg-terracotta/10 text-terracotta shrink-0 border border-terracotta/20">
                    <FaAward size={16} />
                  </div>
                  <div>
                    <p className="text-ivory font-medium text-lg leading-tight">
                      Cisco Networking Academy (NetAcad)
                    </p>
                    <p className="text-ivory/60 text-sm mt-1.5">
                      Junior Cybersecurity Analyst Career Path — Certification
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="mt-1 p-2.5 rounded-full bg-terracotta/10 text-terracotta shrink-0 border border-terracotta/20">
                    <FaCertificate size={16} />
                  </div>
                  <div>
                    <p className="text-ivory font-medium text-lg leading-tight">
                      Additional online courses
                    </p>
                    <p className="text-ivory/40 text-sm mt-1.5 italic">
                      placeholder — will be updated manually with specific course names
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
