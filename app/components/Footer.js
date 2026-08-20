import Link from "next/link";
import { Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[#F0DDD4] bg-[#FFF5F0]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-black text-[#1B1B38]">
                Charan <span className="text-[#F85E00]">P</span>
              </span>
            </Link>
            <p className="text-[#65677A] text-sm leading-relaxed max-w-sm">
              Product designer and digital creative director working in design & full-stack development, specializing in user interface design.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-white border border-[#EADBCE] flex items-center justify-center text-[#4A5568] hover:text-[#F85E00] hover:border-[#F85E00] transition-all shadow-sm"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/charan-p-798b92304"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white border border-[#EADBCE] flex items-center justify-center text-[#4A5568] hover:text-[#F85E00] hover:border-[#F85E00] transition-all shadow-sm"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z" />
                </svg>
              </a>
              {/* Mail */}
              <a
                href="mailto:charanp044@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-white border border-[#EADBCE] flex items-center justify-center text-[#4A5568] hover:text-[#F85E00] hover:border-[#F85E00] transition-all shadow-sm"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#1B1B38] font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#65677A] hover:text-[#F85E00] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#65677A] hover:text-[#F85E00] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-[#65677A] hover:text-[#F85E00] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/skills" className="text-[#65677A] hover:text-[#F85E00] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="text-[#65677A] hover:text-[#F85E00] transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#65677A] hover:text-[#F85E00] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Availability Badge */}
          <div>
            <h4 className="text-[#1B1B38] font-bold mb-4 text-sm uppercase tracking-wider">Status</h4>
            <div className="p-5 rounded-2xl bg-white border border-[#EEDCD3] space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider">24 Hours Active</span>
              </div>
              <p className="text-xs text-[#65677A]">
                Available for full-time roles, freelance projects, and custom web builds.
              </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-[#EADBCE] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#82869A]">
          <p>© {new Date().getFullYear()} Charan P. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-[#F85E00] fill-[#F85E00]" /> by Charan P
          </p>
        </div>
      </div>
    </footer>
  );
}
