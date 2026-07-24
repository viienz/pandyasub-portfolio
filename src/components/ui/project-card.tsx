import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "./badge";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  tagline: string;
  badges: string[];
  slug: string;
  imageUrl?: string;
  inDevelopment?: boolean;
  className?: string;
}

export function ProjectCard({ title, tagline, badges, slug, imageUrl, inDevelopment, className }: ProjectCardProps) {
  const fallbackImage = "https://placehold.co/1600x900/393e41/f6f7eb?text=" + encodeURIComponent(title);
  const imageSource = imageUrl || fallbackImage;

  return (
    <Link href={`/projects/${slug}`} className={cn("group block", className)}>
      <div className="relative h-full flex flex-col rounded-2xl bg-gunmetal-light/30 border border-ivory/10 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-terracotta/50 hover:shadow-[0_0_30px_-5px_rgba(233,79,55,0.2)] overflow-hidden">
        
        {/* Header with Title and Optional Badge */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-space text-2xl font-bold text-ivory group-hover:text-terracotta transition-colors">
            {title}
          </h3>
          {inDevelopment && (
            <Badge className="bg-transparent border-terracotta text-terracotta text-[10px] uppercase tracking-wider px-2 py-0.5">
              In Development
            </Badge>
          )}
        </div>

        {/* Thumbnail */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gunmetal-light/50 mb-6">
          <Image
            src={imageSource}
            alt={`${title} preview`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            unoptimized={!imageUrl}
          />
          <div className="absolute inset-0 bg-gunmetal opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
        </div>

        <div className="flex-1 flex flex-col">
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
