export interface Experience {
  company: string;
  companyDetail?: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  description?: string[];
  tags?: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    company: "Green Tech Innovation",
    companyDetail: "Grupo Nacional Gás · Grupo Edson Queiroz",
    role: "Analista Desenvolvedor Sênior",
    period: "Jan 2026 – Present",
    duration: "5 months",
    location: "Salvador, Bahia, Brasil",
    current: true,
    description: [
      "Sustentação de aplicação monolítica legada em Java com alta criticidade de negócio.",
      "Desenvolvimento e manutenção de Web Services RESTful em Spring Boot.",
      "Manutenção e aprimoramento de aplicativos Flutter — correção de bugs e novas funcionalidades.",
      "Desenvolvimento de integrações empresariais com SAP, Omie e outras soluções de gestão.",
      "Gestão de deploys em homologação e produção, garantindo estabilidade e continuidade operacional.",
    ],
    tags: ["Java", "Spring Boot", "Flutter", "SAP", "Omie", "Docker", "REST API"],
  },
  {
    company: "Green Tech Innovation",
    companyDetail: "Grupo Nacional Gás · Grupo Edson Queiroz",
    role: "Analista Desenvolvedor Pleno",
    period: "Feb 2025 – Jan 2026",
    duration: "1 year",
    location: "Salvador, Bahia, Brasil",
    description: [
      "Sustentação de aplicação monolítica legada em Java.",
      "Desenvolvimento de Web Services RESTful em Spring Boot.",
      "Manutenção de aplicativos Flutter e implementação de novas funcionalidades.",
      "Integrações com sistemas empresariais como SAP e Omie.",
      "Gerenciamento de deploys em ambientes de homologação e produção.",
    ],
    tags: ["Java", "Spring Boot", "Flutter", "SAP", "REST API"],
  },
  {
    company: "NaturalBit Tecnologia",
    role: "Desenvolvedor Full-stack",
    period: "Sep 2023 – Feb 2025",
    duration: "1 year 6 months",
    location: "Pato Branco, Paraná, Brasil",
    description: [
      "Desenvolvimento de novos módulos para o sistema legado da empresa (Spring Web, Java Server Faces).",
      "Criação de novas soluções com Spring Boot RESTful, Java e PostgreSQL.",
      "Desenvolvimento de interfaces modernas com Next.js e Shadcn/UI.",
      "Manutenção em aplicativos Flutter.",
    ],
    tags: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Flutter", "JSF", "Shadcn/UI"],
  },
  {
    company: "NaturalBit Tecnologia",
    role: "Suporte Técnico",
    period: "Mar 2022 – Sep 2023",
    duration: "1 year 7 months",
    location: "Pato Branco, Paraná, Brasil",
    description: [
      "Suporte técnico B2B, auxiliando clientes na resolução de problemas de sistemas.",
      "Primeiro contato com o ambiente de desenvolvimento e infraestrutura da empresa.",
      "Transição para a área de desenvolvimento após demonstrar habilidades técnicas.",
    ],
    tags: ["Technical Support", "B2B", "IT Infrastructure"],
  },
];
