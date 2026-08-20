import Image from "next/image";
import { Cloud, Code2, Award, Sparkles, CheckCircle2 } from "lucide-react";

export default function AchievementsPage() {
  const achievements = [
    {
      title: "Completed Internship in Cloud Computing",
      issuer: "Cloud Computing Internship",
      date: "Completed",
      description: "Hands-on experience in cloud infrastructure, AWS architecture, virtualization, serverless deployments, and cloud resource management.",
      icon: <Cloud className="w-8 h-8 text-[#F85E00]" />
    },
    {
      title: "Internship in Web Development",
      issuer: "Web Development Internship",
      date: "Completed",
      description: "Practical engineering experience developing responsive user interfaces, full-stack web applications, REST APIs, and database integrations.",
      icon: <Code2 className="w-8 h-8 text-blue-500" />
    },
    {
      title: "NASSCOM Certificate in Cloud Computing",
      issuer: "NASSCOM (FutureSkills)",
      date: "Completed",
      description: "Certified proficiency in cloud concepts, cloud service models (IaaS/PaaS/SaaS), cloud security principles, and scalable cloud systems.",
      icon: <Award className="w-8 h-8 text-emerald-500" />
    }
  ];

  return (
    <div className="space-y-16 py-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">Milestones & Credentials</span>
        <h1 className="text-4xl sm:text-5xl font-black text-[#1B1B38]">
          Achievements & <span className="text-[#F85E00]">Certifications</span>
        </h1>
        <p className="text-[#65677A] text-sm sm:text-base">
          Industry internships, verified credentials, and practical cloud computing qualifications.
        </p>
      </div>

      {/* Grid of Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {achievements.map((item, idx) => (
          <div
            key={idx}
            className="sample-card p-7 border border-[#F0DDD4] flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-[#FFF0E8] border border-[#FFDCD0] shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  {item.date}
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#F85E00] uppercase tracking-wider block">
                  {item.issuer}
                </span>
                <h3 className="text-xl font-black text-[#1B1B38] group-hover:text-[#F85E00] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-[#65677A] text-xs sm:text-sm leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Highlight Box featuring charan.jpeg */}
      <div className="sample-card p-8 sm:p-12 border-2 border-[#FFE8DE] bg-gradient-to-r from-white via-[#FFFBF9] to-[#FFF3ED] relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-md">
        <div className="relative w-36 h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-white shadow-xl">
          <Image
            src="/charan.jpeg"
            alt="Charan P"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F85E00] uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1B1B38]">
            Industry-Tested Skills & Continuous Growth
          </h2>
          <p className="text-[#65677A] text-sm max-w-xl">
            Applying practical internship experience and verified NASSCOM cloud credentials to build scalable, high-performance web and cloud solutions.
          </p>
        </div>
      </div>

    </div>
  );
}

