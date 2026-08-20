export default function ProjectsPage() {
  const projects = [
    {
      title: "Colenq - College Enquiry Chatbot",
      category: "AWS & AI Cloud",
      tags: ["AWS Lex", "AWS Lambda", "AWS S3", "CloudFormation", "DynamoDB"],
      description: "A college enquiry chatbot designed to help students quickly get information about college courses, admissions, facilities, and academic enquiries using AWS cloud services.",
      year: "2026",
      badgeColor: "bg-[#FFF0E8] border-[#FFDCD0] text-[#F85E00]",
      link: "#",
      github: "#",
    },
    {
      title: "Helping Hand - AI Career Mentor",
      category: "AI & Full-Stack",
      tags: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
      description: "An AI-powered career guidance platform that helps students understand their skills, interests, and strengths to discover suitable career paths.",
      year: "2026",
      badgeColor: "bg-[#EBF3FF] border-[#D0E2FF] text-[#2563EB]",
      link: "#",
      github: "#",
    },
    {
      title: "Gym Website & Membership Portal",
      category: "Web Development",
      tags: ["React", "PostgreSQL / SQL", "Tailwind CSS", "Docker"],
      description: "A modern and responsive gym website designed to showcase fitness programs, memberships, trainers, facilities, and provide an engaging user experience.",
      year: "2025",
      badgeColor: "bg-[#FEF2F2] border-[#FEE2E2] text-[#DC2626]",
      link: "#",
      github: "#",
    },
    {
      title: "Cloud Infrastructure Automation",
      category: "DevOps & AWS",
      tags: ["AWS EC2", "Docker", "CI/CD", "CCNA Networking"],
      description: "Automated deployment pipeline and networking architecture for high-availability microservices across AWS regions.",
      year: "2025",
      badgeColor: "bg-[#F0FDF4] border-[#DCFCE7] text-[#16A34A]",
      link: "#",
      github: "#",
    },
  ];

  return (
    <div className="space-y-12 py-6 max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">Portfolio</span>
        <h1 className="text-4xl sm:text-5xl font-black text-[#1B1B38]">
          Featured <span className="text-[#F85E00]">Projects</span>
        </h1>
        <p className="text-[#65677A] text-sm sm:text-base">
          Explore full-stack web applications, AWS cloud implementations, and AI platforms.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="sample-card p-8 border border-[#F0DDD4] flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`px-3.5 py-1 rounded-full border text-xs font-bold shadow-2xs ${project.badgeColor}`}>
                  {project.category}
                </span>
                <span className="text-xs font-mono font-bold text-[#65677A]">
                  {project.year}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#1B1B38] group-hover:text-[#F85E00] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#65677A] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-lg bg-[#FFF9F6] border border-[#EADBCE] text-xs text-[#1B1B38] font-mono font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
