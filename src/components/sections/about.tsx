import { SectionHeading } from "../ui/section-heading";
import { FadeIn } from "../ui/fade-in";
import { Container } from "../ui/container";
import { FaGraduationCap, FaAward, FaCertificate } from "react-icons/fa";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <Container>
        <FadeIn>
          <SectionHeading title="About Me" />
        </FadeIn>
        
        <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start mt-12">
          
          {/* Left Column: Photo */}
          <FadeIn delay={0.2} direction="right" className="w-full md:w-2/3 lg:w-5/12 flex justify-center lg:justify-start">
             <div className="relative w-full aspect-[4/5] max-w-[360px] mx-auto lg:mx-0 mt-8 lg:mt-0">
                {/* Decorative Glow - offset slightly and larger */}
                <div className="absolute -inset-4 md:-inset-8 bg-terracotta rounded-full opacity-15 blur-3xl translate-x-4 translate-y-4" />
                
                {/* Decorative Offset Border */}
                <div className="absolute inset-0 border-2 border-terracotta/50 rounded-tl-[48px] rounded-br-[48px] rounded-tr-xl rounded-bl-xl translate-x-4 translate-y-4 -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />

                {/* Photo container with asymmetric border radius */}
                <div className="absolute inset-0 rounded-tl-[48px] rounded-br-[48px] rounded-tr-xl rounded-bl-xl overflow-hidden bg-gunmetal-light relative group shadow-2xl">
                  
                  {/* The actual image */}
                  <img
                    src="/images/formal3.png"
                    alt="Nuell - About Me"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Light Tint Overlay (Subtle 15-20% opacity) */}
                  <div className="absolute inset-0 bg-gunmetal/20 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none" />
                  <div className="absolute inset-0 bg-terracotta/15 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-0 pointer-events-none" />
                  
                </div>
             </div>
          </FadeIn>

          {/* Right Column: Text + Education */}
          <FadeIn delay={0.4} direction="up" className="w-full lg:w-7/12">
            
            {/* About Text */}
            <div className="prose prose-invert prose-lg max-w-none text-ivory/80 mb-12">
              <p className="leading-relaxed">
              I'm an Informatics student at Universitas Islam Indonesia (UII), Yogyakarta, with a strong interest in software development, quality assurance, and cybersecurity. I enjoy turning ideas into functional applications while ensuring they are reliable and secure. My long-term aspiration is to become a SOC Analyst, and I'm building that foundation through hands-on projects across mobile, web, and testing.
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
                    Junior Cybersecurity Analyst Career Path
                    </p>
                    <p className="text-ivory/60 text-sm mt-1.5">
                    by Cisco Networking Academy (NetAcad)
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="mt-1 p-2.5 rounded-full bg-terracotta/10 text-terracotta shrink-0 border border-terracotta/20">
                    <FaCertificate size={16} />
                  </div>
                  <div>
                    <p className="text-ivory font-medium text-lg leading-tight">
                    AI Mini Camp led by Dicoding
                    </p>
                    <p className="text-ivory/40 text-sm mt-1.5 italic">
                    Dicoding Indonesia
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
