export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
  mediumUrl?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "spring-boot-rest-best-practices",
    title: "Spring Boot RESTful APIs: Padrões que Fazem a Diferença em Produção",
    excerpt:
      "Construir uma API funcional é fácil. Construir uma API robusta, segura e fácil de manter em produção é outra história. Veja os padrões que aplicamos no dia a dia.",
    date: "2026-05-15",
    readTime: "6 min read",
    tags: ["Java", "Spring Boot", "REST API", "Backend", "Best Practices"],
    content: `
# Spring Boot RESTful APIs: Padrões que Fazem a Diferença em Produção

Muitos desenvolvedores conseguem criar endpoints funcionais rapidamente com Spring Boot. 
Mas o que separa uma API de produção de um protótipo é um conjunto de decisões arquiteturais 
e padrões que só se aprende com experiência real.

## O que este artigo cobre

- Estrutura de projetos Spring Boot escalável
- Tratamento de erros padronizado com @ControllerAdvice
- Versionamento de APIs e compatibilidade retroativa
- Estratégias de autenticação com Spring Security e JWT
- Documentação automática com OpenAPI/Swagger

Em breve disponível em detalhes completos.
`,
  },
  {
    slug: "flutter-enterprise-integration",
    title: "Flutter em Ambientes Corporativos: Lições de Integração com SAP e Sistemas Legados",
    excerpt:
      "Integrar um app Flutter com sistemas empresariais como SAP não é trivial. Veja os desafios reais e como resolvê-los — autenticação, sincronização offline e gestão de estado.",
    date: "2026-05-01",
    readTime: "5 min read",
    tags: ["Flutter", "Dart", "SAP", "Mobile", "Enterprise"],
    content: `
# Flutter em Ambientes Corporativos: Lições de Integração com SAP e Sistemas Legados

Aplicativos Flutter têm crescido rapidamente em ambientes corporativos graças à sua 
performance nativa e base de código única para iOS e Android. Mas integrá-los com 
sistemas legados apresenta desafios únicos.

## O que este artigo cobre

- Autenticação OAuth2/SAML em apps Flutter corporativos
- Sincronização offline-first com SQLite local e sync com backend
- Tratamento de respostas de APIs legadas inconsistentes
- Gestão de estado eficiente com Riverpod/BLoC em grandes projetos
- CI/CD para Flutter corporativo

Em breve disponível em detalhes completos.
`,
  },
  {
    slug: "java-legacy-modernization",
    title: "Modernizando Código Java Legado sem Parar a Operação",
    excerpt:
      "Sistemas monolíticos Java de 10+ anos sustentam o core do negócio de muitas empresas. Como evoluir esse código com segurança, sem interromper o que funciona?",
    date: "2026-04-20",
    readTime: "7 min read",
    tags: ["Java", "Legacy Code", "Refactoring", "Architecture", "Spring Boot"],
    content: `
# Modernizando Código Java Legado sem Parar a Operação

Trabalhar com sistemas monolíticos legados em Java é uma realidade para muitos 
desenvolvedores. O desafio não é apenas técnico — é estratégico. Como evoluir 
sem quebrar o que já funciona?

## O que este artigo cobre

- O strangler fig pattern aplicado a sistemas Java
- Criando APIs REST em Spring Boot que envolvem funcionalidades legadas
- Estratégias de teste para código sem cobertura
- Migração gradual de JSF para frameworks modernos
- Documentando sistemas sem documentação

Em breve disponível em detalhes completos.
`,
  },
];
