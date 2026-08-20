import { Code2, Server, Database, Cloud } from "lucide-react";

export default function SkillsPage() {
  const skillCategories = [
    {
      title: "Frontend Engineering",
      icon: <Code2 className="w-6 h-6 text-[#F85E00]" />,
      description: "Crafting fast, accessible, and responsive user interfaces with modern web standards.",
      skills: [
        "React.js",
        "Next.js (App Router)",
        "JavaScript (ES6+)",
        "TypeScript",
        "Tailwind CSS",
        "Vanilla CSS3",
        "HTML5 & Semantic Web",
        "Responsive UI Layouts"
      ]
    },
    {
      title: "AWS Cloud, DevOps & Networking",
      icon: <Cloud className="w-6 h-6 text-[#F85E00]" />,
      description: "Passionate about AWS cloud architecture, CI/CD automation, and computer networks.",
      skills: [
        "AWS Cloud (EC2, S3, Lambda)",
        "AWS DynamoDB & API Gateway",
        "DevOps & CI/CD Pipelines",
        "Docker Containerization",
        "CCNA Networking & Protocols",
        "TCP/IP & Routing Principles",
        "Linux System & Bash Scripting",
        "Git & GitHub Version Control"
      ]
    },
    {
      title: "Backend Engineering",
      icon: <Server className="w-6 h-6 text-[#F85E00]" />,
      description: "Building scalable backend services, RESTful APIs, and microservice architectures.",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful API Development",
        "Microservices Architecture",
        "Serverless Computing",
        "API Integration & Middleware",
        "JSON Web Services",
        "Backend Performance & Security"
      ]
    },
    {
      title: "Databases & Storage",
      icon: <Database className="w-6 h-6 text-[#F85E00]" />,
      description: "Designing relational and NoSQL database schemas with high availability.",
      skills: [
        "SQL (PostgreSQL / MySQL)",
        "MongoDB (NoSQL)",
        "AWS DynamoDB",
        "Data Modeling & Normalization",
        "CRUD Operations",
        "Query Optimization",
        "Database Indexing",
        "Cloud Storage (AWS S3)"
      ]
    }
  ];

  return (
    <div className="space-y-16 py-6 max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F85E00]">
          Technical Expertise
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-[#1B1B38]">
          Skills & <span className="text-[#F85E00]">Proficiencies</span>
        </h1>
        <p className="text-[#65677A] text-sm sm:text-base">
          A comprehensive breakdown of technical domains in Frontend, Backend, AWS Cloud, DevOps, CCNA Networking, and Databases.
        </p>
      </div>

      {/* Skills Grid - Clean Pill Badges without percentages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((cat, idx) => (
          <div
            key={idx}
            className="sample-card p-8 space-y-5 hover:shadow-xl transition-all duration-300 border border-[#F0DDD4] flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3.5 pb-2 border-b border-[#F7EBE5]">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] border border-[#FFDCD0] flex items-center justify-center shrink-0 shadow-sm">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#1B1B38]">{cat.title}</h3>
                </div>
              </div>

              <p className="text-xs text-[#65677A] leading-relaxed">
                {cat.description}
              </p>
            </div>

            {/* Skills Tag Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="px-3.5 py-2 rounded-xl bg-[#FFF9F6] border border-[#EADBCE] text-xs font-bold text-[#1B1B38] hover:border-[#F85E00] hover:text-[#F85E00] transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F85E00]"></span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
