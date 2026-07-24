import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { Container } from "@/components/ui/container";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const projectIndex = projects.findIndex((p) => p.slug === params.slug);
  
  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  
  const fallbackImage = "https://placehold.co/1600x900/393e41/f6f7eb?text=" + encodeURIComponent(project.title);
  const imageSource = project.imageUrl || fallbackImage;

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col pt-24 pb-20">
        <Container>
          <FadeIn>
            <Link 
              href="/#projects" 
              className="inline-flex items-center text-ivory/60 hover:text-terracotta mb-8 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative aspect-video w-full rounded-2xl bg-gunmetal-light/50 border border-ivory/10 mb-12 flex items-center justify-center overflow-hidden">
              <Image
                src={imageSource}
                alt={`${project.title} screenshot`}
                fill
                className="object-cover object-center"
                unoptimized={!project.imageUrl}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <h1 className="font-space text-4xl md:text-6xl font-bold text-ivory mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-ivory/70 mb-6">
              {project.tagline}
            </p>
            {project.inDevelopment && (
              <div className="mb-8 border border-terracotta/50 bg-terracotta/10 rounded-lg p-4 text-terracotta font-medium">
                This project is still under active development. Full features, demo video, and repository link will be available soon.
              </div>
            )}
            <div className="border-b border-ivory/10 pb-4 mb-8" />
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="md:col-span-2 space-y-12">
              <FadeIn delay={0.3} direction="up">
                <h2 className="text-2xl font-space font-bold text-ivory mb-4">Overview</h2>
                <p className="text-ivory/80 leading-relaxed text-lg">
                  {project.overview}
                </p>
              </FadeIn>

              <FadeIn delay={0.4} direction="up">
                <h2 className="text-2xl font-space font-bold text-ivory mb-4">Key Features</h2>
                <ul className="list-disc list-inside text-ivory/80 leading-relaxed text-lg space-y-2">
                  {project.keyFeatures.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={0.5} direction="up">
                <h2 className="text-2xl font-space font-bold text-ivory mb-4">Highlights</h2>
                <p className="text-ivory/80 leading-relaxed text-lg bg-gunmetal-light/30 p-6 rounded-xl border border-terracotta/20">
                  {project.highlights}
                </p>
              </FadeIn>
            </div>

            <div className="space-y-12">
              <FadeIn delay={0.3} direction="left">
                <h2 className="text-xl font-space font-bold text-ivory mb-4">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.badges.map((badge) => (
                    <Badge key={badge} className="bg-gunmetal-light border-transparent text-sm">
                      {badge}
                    </Badge>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.4} direction="left" className="flex flex-col gap-4">
                <Button 
                  variant="primary" 
                  className="w-full" 
                  href={project.demoUrl ?? "#"}
                  disabled={!project.demoUrl}
                  target={project.demoUrl ? "_blank" : undefined}
                  rel={project.demoUrl ? "noopener noreferrer" : undefined}
                >
                  {project.demoUrl ? "Watch Demo" : "Watch Demo (Coming Soon)"}
                </Button>
                <Button 
                  variant="secondary" 
                  className="w-full" 
                  href={project.githubUrl ?? "#"}
                  disabled={!project.githubUrl}
                  target={project.githubUrl ? "_blank" : undefined}
                  rel={project.githubUrl ? "noopener noreferrer" : undefined}
                >
                  {project.githubUrl ? "View on GitHub" : "GitHub (Coming Soon)"}
                </Button>
              </FadeIn>
            </div>
          </div>

          <FadeIn delay={0.6} className="pt-12 border-t border-ivory/10">
            <div className="flex justify-between items-center">
              <span className="text-ivory/50 uppercase tracking-widest text-sm font-space">
                Next Project
              </span>
              <Link 
                href={`/projects/${nextProject.slug}`}
                className="group flex items-center text-xl font-space font-bold text-ivory hover:text-terracotta transition-colors"
              >
                {nextProject.title}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </FadeIn>
        </Container>
      </main>
      <Footer />
    </>
  );
}
