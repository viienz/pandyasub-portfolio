import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FadeIn } from "../ui/fade-in";
import { Container } from "../ui/container";
import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-ivory/10 bg-gunmetal pt-20 pb-10">
      <Container>
        <FadeIn className="flex flex-col items-center text-center mb-16">
          <h2 className="font-space text-4xl md:text-5xl font-bold text-ivory mb-4">
            Get in Touch
          </h2>
          <p className="text-ivory/70 text-lg max-w-xl mb-8">
            Feel free to reach out via email or connect with me on LinkedIn and GitHub.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="mailto:devinsubarkah@gmail.com"
              className="p-4 rounded-full bg-gunmetal-light border border-ivory/10 text-ivory hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={24} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/devinpandya"
              className="p-4 rounded-full bg-gunmetal-light border border-ivory/10 text-ivory hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin size={24} />
            </Link>
            <Link
              href="https://github.com/viienz"
              className="p-4 rounded-full bg-gunmetal-light border border-ivory/10 text-ivory hover:bg-terracotta hover:text-white hover:border-terracotta transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={24} />
            </Link>
          </div>
        </FadeIn>

        <div className="text-center text-ivory/40 text-sm">
          © 2026 PandyaSub. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

