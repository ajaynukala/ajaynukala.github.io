import Link from "next/link";
import { Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 bg-[#020205]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
          <Code2 className="w-6 h-6 text-neon-cyan" />
          <span className="font-bold text-xl tracking-wider text-white">
            AJAY<span className="text-neon-cyan">.DEV</span>
          </span>
        </div>

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Ajay Nukala. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-gray-400">
          <Link href="#about" className="hover:text-white transition-colors">About</Link>
          <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

      </div>
    </footer>
  );
}
