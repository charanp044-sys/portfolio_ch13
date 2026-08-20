import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  ShoppingBag,
  Download,
  Sparkles
} from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-28 py-6 max-w-6xl mx-auto">

      {/* =========================================================================
          HERO SECTION (Matches Top Hero in Sample)
         ========================================================================= */}
      <section className="relative pt-6 pb-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Heading & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center sm:text-left relative z-10">

            {/* Playful Floating Welcome Tag */}
            <div className="flex items-center justify-center sm:justify-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF0E8] border border-[#FFDCD0] text-xs font-bold text-[#F85E00] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#F85E00]" />
                <span>Welcome to my Portfolio</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#1B1B38] tracking-tight leading-[1.08]">
              Hi, I Am <br />
              <span className="text-[#F85E00]">Charan P</span>
            </h1>

            {/* Subtitle matching personalized details */}
            <p className="text-base sm:text-lg text-[#65677A] max-w-lg leading-relaxed">
              MCA Scholar at CHRIST (Deemed to be University) and Full-Stack Engineer deeply passionate about AWS Cloud architecture, DevOps automation, CCNA networking, and modern web applications.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start">
              <Link
                href="/contact"
                className="px-9 py-3.5 rounded-xl sample-button-orange font-bold text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/25"
              >
                Hire Me
              </Link>
              <Link
                href="/projects"
                className="px-7 py-3.5 rounded-xl bg-white border border-[#EADBCE] text-[#1B1B38] font-bold text-base hover:bg-gray-50 transition-all shadow-sm flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-[#F85E00]" />
              </Link>
            </div>

          </div>

          {/* Right Column: Hero Image with charan.jpeg & Floating Badges */}
          <div className="lg:col-span-5 relative flex justify-center items-center">

            {/* Background Soft Coral / Purple Gradient Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] bg-gradient-to-tr from-[#FFD2C0] via-[#FFDFD2] to-[#E9DAFF] rounded-full filter blur-xl opacity-90" />

            {/* Profile Image Frame with charan.jpeg */}
            <div className="relative w-[300px] h-[380px] sm:w-[350px] sm:h-[430px] rounded-[36px] overflow-hidden shadow-2xl bg-[#FFF2EB] border-4 border-white">
              <Image
                src="/charan.jpeg"
                alt="Charan P"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 300px, 350px"
              />
              {/* Soft bottom fade */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFE9E0]/90 to-transparent" />
            </div>

            {/* Floating Badge 1: Top Right - AWS Cloud & DevOps */}
            <div className="absolute -top-4 -right-2 sm:right-2 sample-badge px-4 py-3 flex items-center gap-3 animate-sample-float-1 z-20">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6E5] flex items-center justify-center text-amber-500 text-xl shadow-sm">
                ☁️
              </div>
              <div className="text-left">
                <h5 className="text-xs font-black text-[#1B1B38]">AWS Cloud</h5>
                <p className="text-[11px] font-bold text-[#F85E00]">Architecture</p>
              </div>
            </div>

            {/* Floating Badge 2: Bottom Left - MCA @ CHRIST */}
            <div className="absolute bottom-6 -left-4 sm:-left-8 sample-badge p-3 flex items-center gap-3 animate-sample-float-2 z-20">
              <div className="w-10 h-10 rounded-full bg-[#FFF0EB] flex items-center justify-center text-orange-500 font-bold text-lg">
                🎓
              </div>
              <div className="text-left pr-2">
                <h5 className="text-xs font-black text-[#1B1B38]">MCA Scholar</h5>
                <p className="text-[10px] text-[#82869A]">CHRIST University</p>
              </div>
            </div>

            {/* Floating Badge 3: Right Side - Shopify Pill Badge */}
            <div className="absolute top-1/2 -right-4 sm:-right-6 sample-badge p-3.5 flex flex-col items-center gap-2 z-20">
              <div className="w-11 h-11 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center text-emerald-600 shadow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#1B1B38]">shopify</span>
              <div className="space-y-1 w-8">
                <div className="h-1 bg-[#E2E8F0] rounded-full w-full"></div>
                <div className="h-1 bg-[#94A3B8] rounded-full w-3/4"></div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          MY AWESOME SERVICES (Two-Column Layout matching sample)
         ========================================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">

        {/* Left Column: Stacked Service Cards */}
        <div className="lg:col-span-6 space-y-6">

          {/* Service Card 1: Developer */}
          <div className="sample-card-service p-6 flex items-center gap-5 hover:translate-x-2 transition-transform duration-200">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF0E8] border border-[#FFDCD0] flex items-center justify-center text-2xl shrink-0">
              💻
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-black text-[#1B1B38]">Developer</h4>
              <p className="text-xs text-[#65677A] leading-relaxed">
                Building scalable web applications, robust cloud APIs, and responsive frontends using Next.js, React, and modern full-stack tools.
              </p>
            </div>
          </div>

          {/* Service Card 2: UI/UX */}
          <div className="sample-card-service p-6 flex items-center gap-5 hover:translate-x-2 transition-transform duration-200">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF5F8] border border-[#FFD9E8] flex items-center justify-center text-2xl shrink-0">
              🎨
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-black text-[#1B1B38]">Ui/Ux</h4>
              <p className="text-xs text-[#65677A] leading-relaxed">
                Designing intuitive user journeys, wireframes, high-fidelity prototypes, and sleek design systems in Figma.
              </p>
            </div>
          </div>

          {/* Service Card 3: Cloud & AI */}
          <div className="sample-card-service p-6 flex items-center gap-5 hover:translate-x-2 transition-transform duration-200">
            <div className="w-14 h-14 rounded-2xl bg-[#F4F0FF] border border-[#E4D9FF] flex items-center justify-center text-2xl shrink-0">
              ⚡
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-black text-[#1B1B38]">Cloud & AI Solutions</h4>
              <p className="text-xs text-[#65677A] leading-relaxed">
                Integrating intelligent chatbots, AWS cloud architecture, and real-time backend microservices.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Title & Description */}
        <div className="lg:col-span-6 space-y-6 text-center sm:text-left">
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B1B38] leading-tight">
            My Awesome <br />
            <span className="text-[#F85E00]">Services</span>
          </h2>
          <p className="text-base text-[#65677A] leading-relaxed">
            Delivering end-to-end digital excellence for startups, enterprises, and individual founders. From concept to deployment, every detail is engineered for performance and delight.
          </p>
          <div className="pt-2">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full sample-button-orange font-bold text-sm transition-all hover:scale-105"
            >
              <Download className="w-4 h-4" />
              <span>Explore All Services</span>
            </Link>
          </div>
        </div>

      </section>

      {/* =========================================================================
          CLIENTS GET ALWAYS EXCEPTIONAL WORKS FROM ME (Matches Right Hero in sample)
         ========================================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">

        {/* Left Column: Heading & Value Points */}
        <div className="lg:col-span-7 space-y-6 text-center sm:text-left">
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B1B38] leading-tight">
            Clients Get Always <br />
            Exceptional Works <br />
            <span className="text-[#F85E00]">From Me</span>
          </h2>

          <p className="text-base text-[#65677A] leading-relaxed max-w-lg">
            Every project is backed by direct communication, thorough code reviews, and high-impact design standards.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm font-bold text-[#1B1B38]">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</div>
              <span>100% Quality Works</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-[#1B1B38]">
              <div className="w-6 h-6 rounded-full bg-orange-100 text-[#F85E00] flex items-center justify-center text-xs">✓</div>
              <span>Reliable Commitments & Deadlines</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-[#1B1B38]">
              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">✓</div>
              <span>24 Hours Active Response</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Highlight with 24 Hours Active Badge */}
        <div className="lg:col-span-5 relative flex justify-center">

          {/* Glow backdrop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-gradient-to-tr from-[#FFE0D2] to-[#EBDCFF] rounded-full filter blur-xl opacity-80" />

          {/* Photo Frame */}
          <div className="relative w-[280px] h-[360px] sm:w-[320px] sm:h-[400px] rounded-[36px] overflow-hidden shadow-2xl bg-white border-4 border-white">
            <Image
              src="/charan.jpeg"
              alt="Charan P"
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Floating Badge: 24 Hours active */}
          <div className="absolute top-1/4 -left-6 sm:-left-8 sample-badge p-4 flex items-center gap-3 animate-sample-float-1 z-20">
            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 text-xl font-bold">
              ⏱️
            </div>
            <div className="text-left">
              <h5 className="text-xs font-black text-[#1B1B38]">24 Hours active</h5>
              <p className="text-[10px] text-[#65677A]">Instant feedback & chat</p>
            </div>
          </div>

        </div>

      </section>

      {/* =========================================================================
          RECENT PROJECT (3-Column Showcase)
         ========================================================================= */}
      <section className="space-y-8 pt-8">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B1B38]">
            Recent <span className="text-[#F85E00]">Project</span>
          </h2>
          <Link
            href="/projects"
            className="text-sm font-bold text-[#F85E00] hover:text-[#E05300] flex items-center gap-1.5"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Project 1: Colenq */}
          <div className="sample-card p-7 border border-[#F0DDD4] flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[#FFF0E8] border border-[#FFDCD0] text-[#F85E00] text-xs font-bold shadow-xs">
                  AWS & AI Chatbot
                </span>
                <span className="text-xs font-mono font-bold text-[#65677A]">2026</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#1B1B38] group-hover:text-[#F85E00] transition-colors">
                  Colenq
                </h3>
                <p className="text-sm text-[#65677A] leading-relaxed">
                  A college enquiry chatbot designed to help students quickly get information about college courses, admissions, facilities, and academic enquiries using AWS services.
                </p>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["AWS Lex", "AWS Lambda", "AWS S3", "CloudFormation", "DynamoDB"].map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#FFF9F6] border border-[#EADBCE] text-[11px] font-mono font-semibold text-[#1B1B38]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#F7EBE5] mt-6">
              <Link
                href="/projects"
                className="w-full py-3 rounded-xl bg-[#FFF0E8] hover:bg-[#F85E00] text-[#F85E00] hover:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Project 2: Helping Hand */}
          <div className="sample-card p-7 border border-[#F0DDD4] flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[#EBF3FF] border border-[#D0E2FF] text-[#2563EB] text-xs font-bold shadow-xs">
                  AI Career Mentor
                </span>
                <span className="text-xs font-mono font-bold text-[#65677A]">2026</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#1B1B38] group-hover:text-[#F85E00] transition-colors">
                  Helping Hand
                </h3>
                <p className="text-sm text-[#65677A] leading-relaxed">
                  An AI-powered career guidance platform that helps students understand their skills, interests, and strengths to discover suitable career paths.
                </p>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Next.js", "Node.js", "MongoDB", "Tailwind"].map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#FFF9F6] border border-[#EADBCE] text-[11px] font-mono font-semibold text-[#1B1B38]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#F7EBE5] mt-6">
              <Link
                href="/projects"
                className="w-full py-3 rounded-xl bg-[#FFF0E8] hover:bg-[#F85E00] text-[#F85E00] hover:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Project 3: Gym Website */}
          <div className="sample-card p-7 border border-[#F0DDD4] flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-[#FEF2F2] border border-[#FEE2E2] text-[#DC2626] text-xs font-bold shadow-xs">
                  Web Development
                </span>
                <span className="text-xs font-mono font-bold text-[#65677A]">2025</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#1B1B38] group-hover:text-[#F85E00] transition-colors">
                  Gym Website
                </h3>
                <p className="text-sm text-[#65677A] leading-relaxed">
                  A modern and responsive gym website designed to showcase fitness programs, memberships, trainers, facilities, and provide an engaging experience.
                </p>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["React", "SQL / Postgres", "Tailwind", "Docker"].map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#FFF9F6] border border-[#EADBCE] text-[11px] font-mono font-semibold text-[#1B1B38]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#F7EBE5] mt-6">
              <Link
                href="/projects"
                className="w-full py-3 rounded-xl bg-[#FFF0E8] hover:bg-[#F85E00] text-[#F85E00] hover:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          PERFECT SOLUTION FOR YOUR BUSINESS (CTA Card)
         ========================================================================= */}
      <section className="sample-card p-8 sm:p-12 border-2 border-[#FFE8DE] bg-gradient-to-r from-white via-[#FFFBF9] to-[#FFF3ED] relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-8 space-y-3 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">
              Let’s Collaborate
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1B1B38]">
              Perfect Solution <span className="text-[#F85E00]">For Your Business</span>
            </h2>
            <p className="text-sm text-[#65677A] max-w-xl">
              Looking for a tailored web platform, AI tool integration, or sleek user interface? Let’s turn your vision into an exceptional product.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <Link
              href="/contact"
              className="px-9 py-4 rounded-full sample-button-orange text-white font-bold text-base shadow-xl shadow-orange-500/30 hover:scale-105 transition-all"
            >
              Contact Me
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}