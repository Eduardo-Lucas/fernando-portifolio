export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend & APIs",
    icon: "server",
    skills: ["Java", "Spring Boot", "Spring Web", "RESTful APIs", "Java Server Faces"],
  },
  {
    category: "Mobile",
    icon: "smartphone",
    skills: ["Flutter", "Dart", "Cross-platform", "iOS & Android"],
  },
  {
    category: "Frontend",
    icon: "monitor",
    skills: ["Vue.js", "Next.js", "Shadcn/UI", "HTML/CSS", "JavaScript"],
  },
  {
    category: "Databases",
    icon: "database",
    skills: ["PostgreSQL", "SQL", "Redis", "Query Optimization", "Data Modeling"],
  },
  {
    category: "DevOps & Infra",
    icon: "cloud",
    skills: ["Docker", "WildFly", "Webmin", "Linux", "CI/CD"],
  },
  {
    category: "Integrations",
    icon: "briefcase",
    skills: ["SAP", "Omie", "REST Integrations", "Webhook", "Enterprise Systems"],
  },
  {
    category: "Architecture",
    icon: "layers",
    skills: ["Monolithic Architecture", "Microservices", "System Design", "Legacy Modernization"],
  },
  {
    category: "Tools & Methods",
    icon: "cpu",
    skills: ["Git", "Agile", "Deploy Management", "API Testing", "Pair Programming with AI"],
  },
];
