import { cn } from "@/lib/utils";
import Link from "next/link";
import { Badge } from "./badge";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  tagline: string;
  badges: string[];
  slug: string;
  className?: string;
}

export function ProjectCard({ title, tagline, badges, slug, className }: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className={cn("group block", className)}>
      <div className="relative h-full flex flex-col rounded-2xl bg-gunmetal-light/30 border border-ivory/10 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-terracotta/50 hover:shadow-[0_0_30px_-5px_rgba(233,79,55,0.2)] overflow-hidden">
        {/* Placeholder for thumbnail */}
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-gunmetal-light/50 mb-6 relative">
          <div className="absolute inset-0 flex items-center justify-center text-ivory/20 font-space text-xl">
            {title} Preview
          </div>
          <div className="absolute inset-0 bg-gunmetal opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="font-space text-2xl font-bold text-ivory mb-2 group-hover:text-terracotta transition-colors">
            {title}
          </h3>
          <p className="text-ivory/70 mb-6 flex-1">
            {tagline}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {badges.map((badge) => (
              <Badge key={badge} className="bg-gunmetal-light border-transparent">
                {badge}
              </Badge>
            ))}
          </div>

          <div className="flex items-center text-terracotta font-medium mt-auto">
            View Details 
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}
