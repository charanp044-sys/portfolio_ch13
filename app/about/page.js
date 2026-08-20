import Image from "next/image";
import Link from "next/link";
import { Cloud, Server, MapPin, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "CHRIST (Deemed to be University)",
      status: "Currently Pursuing (Post Graduation)",
      location: "Bangalore / India",
      description: "Focusing on advanced cloud computing, distributed systems, software engineering, and full-stack development.",
      icon: "🎓"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Hindustan Institute of Technology and Science (Hindustan University)",
      status: "Completed (Under Graduation)",
      location: "Chennai, Tamil Nadu",
      description: "Graduated with strong fundamentals in computer science, database management, web technologies, and programming.",
      icon: "🏛️"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "St. Mary's Boys' Higher Secondary School",
      status: "Completed (Higher Secondary)",
      location: "Chennai, Tamil Nadu",
      description: "Completed higher secondary education with a focused foundation in science and mathematics.",
      icon: "🏫"
    }
  ];

  return (
    <div className="space-y-16 py-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">About Me</span>
        <h1 className="text-4xl sm:text-5xl font-black text-[#1B1B38]">
          Passionate Engineer & <span className="text-[#F85E00]">Cloud AWS Enthusiast</span>
        </h1>
        <p className="text-[#65677A] text-sm sm:text-base">
          MCA Scholar at CHRIST University with a strong passion for AWS Cloud, DevOps, CCNA Networking, and Full-Stack Development.
        </p>
      </div>

      {/* Main Grid: Bio + Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Image Card */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-sm h-[450px] rounded-[36px] overflow-hidden shadow-2xl bg-white border-4 border-white">
            <Image
              src="/charan.jpeg"
              alt="Charan Dev Portrait"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FFE9E0]/90 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EADBCE] shadow-sm">
              <h3 className="text-lg font-black text-[#1B1B38]">Charan P</h3>
              <p className="text-xs text-[#F85E00] font-bold">MCA @ CHRIST | Cloud & Full-Stack Developer</p>
            </div>
          </div>
        </div>

        {/* Right Column: Bio details */}
        <div className="lg:col-span-7 space-y-6 text-[#1B1B38]">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1B1B38] leading-tight">
            Building scalable digital solutions with deep passion for AWS Cloud & modern web architecture.
          </h2>

          <p className="text-[#65677A] text-sm sm:text-base leading-relaxed">
            I am currently pursuing my <strong>Master of Computer Applications (MCA) at CHRIST (Deemed to be University)</strong>, after graduating with a <strong>Bachelor of Computer Applications (BCA) from Hindustan University, Chennai</strong> and completing my schooling at <strong>St. Mary&apos;s Boys&apos; Higher Secondary School, Chennai</strong>.
          </p>

          <p className="text-[#65677A] text-sm leading-relaxed">
            I am deeply passionate about <strong>AWS Cloud services</strong> (Lambda, S3, EC2, DynamoDB), <strong>DevOps automation</strong>, <strong>CCNA networking principles</strong>, and engineering clean, high-performance web applications using React, Next.js, and Node.js.
          </p>

          {/* Quick Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="sample-card p-4 border border-[#F0DDD4] flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF0E8] flex items-center justify-center text-[#F85E00] shrink-0 font-bold">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-[#1B1B38]">AWS & Cloud Focus</h4>
                <p className="text-xs text-[#65677A] mt-0.5">Serverless architecture, cloud databases, and AWS integrations.</p>
              </div>
            </div>

            <div className="sample-card p-4 border border-[#F0DDD4] flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF0E8] flex items-center justify-center text-[#F85E00] shrink-0 font-bold">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-[#1B1B38]">Full-Stack & DevOps</h4>
                <p className="text-xs text-[#65677A] mt-0.5">Next.js, Node.js, Docker, SQL, MongoDB, and CCNA networking.</p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full sample-button-orange font-bold text-sm transition-all hover:scale-105"
            >
              Get In Touch
            </Link>
            <a
              href="https://www.linkedin.com/in/charan-p-798b92304"
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3.5 rounded-full bg-white border border-[#EADBCE] text-[#1B1B38] font-bold text-sm hover:border-[#0A66C2] hover:text-[#0A66C2] transition-all shadow-sm flex items-center gap-2"
            >
              <span>Connect on LinkedIn</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>

      {/* Education Timeline Section */}
      <section className="space-y-8 pt-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">
            Academic Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B1B38]">
            Education & <span className="text-[#F85E00]">Qualifications</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="sample-card p-6 border border-[#F0DDD4] flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFF0E8] text-[#F85E00] border border-[#FFDCD0]">
                    {item.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-[#1B1B38] leading-snug">
                    {item.degree}
                  </h3>
                  <p className="text-sm font-bold text-[#F85E00] mt-1">
                    {item.institution}
                  </p>
                  <p className="text-xs text-[#65677A] mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#F85E00]" />
                    <span>{item.location}</span>
                  </p>
                </div>

                <p className="text-xs text-[#65677A] leading-relaxed pt-2 border-t border-[#F7EBE5]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
