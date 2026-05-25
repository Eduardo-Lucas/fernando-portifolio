import AnimatedSection from "@/components/AnimatedSection";
import { skillGroups } from "@/data/skills";
import {
  Server,
  Database,
  Cloud,
  Monitor,
  CheckCircle2,
  Briefcase,
  Layers,
  Cpu,
  MapPin,
  GraduationCap,
  Award,
  Smartphone,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  server: Server,
  database: Database,
  cloud: Cloud,
  monitor: Monitor,
  check: CheckCircle2,
  briefcase: Briefcase,
  layers: Layers,
  cpu: Cpu,
  smartphone: Smartphone,
};

const education = [
  {
    school: "UNINTER Centro Universitário Internacional",
    degree: "CST em Análise e Desenvolvimento de Sistemas",
    period: "Fev 2025 – Dez 2027",
    note: "Em andamento",
  },
  {
    school: "Universidade Tecnológica Federal do Paraná (UTFPR)",
    degree: "Bacharelado em Engenharia de Computação",
    period: "Jan 2021 – Fev 2025",
  },
];

const certifications = [
  "Formação Dart & Flutter",
];

export const metadata = {
  title: "Sobre – Fernando Gnoatto",
  description: "Full-stack Developer especializado em Java, Spring Boot, Flutter e integrações empresariais.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <AnimatedSection className="mb-16 text-center">
          <span className="chip mb-4 inline-block">Sobre Mim</span>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
            <span className="gradient-text">A História</span>
            <br />
            <span className="text-ink">Por Trás do Código</span>
          </h1>
          <p className="max-w-2xl mx-auto text-muted text-lg leading-relaxed">
            Comecei na área de TI em 2022 como suporte técnico B2B e, em menos de 2 anos,
            me tornei desenvolvedor full-stack sênior atuando em sistemas de grande porte.
            Velocidade de aprendizado é a minha principal habilidade.
          </p>
        </AnimatedSection>

        {/* Bio cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          <AnimatedSection direction="left">
            <div className="glass rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <MapPin size={18} className="text-accent" />
                </div>
                <h2 className="text-xl font-bold text-ink">Quem Sou</h2>
              </div>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Desenvolvedor full-stack baseado em Salvador, Bahia, com formação em Engenharia
                  de Computação pela UTFPR e especialização em Java, Spring Boot, Flutter e
                  integrações de sistemas empresariais.
                </p>
                <p>
                  Trabalho atualmente na Green Tech Innovation (Grupo Nacional Gás / Grupo Edson Queiroz),
                  sustentando aplicações Java legadas de alta criticidade e desenvolvendo soluções
                  modernas em Spring Boot e Flutter.
                </p>
                <p>
                  Minha trajetória começou no suporte técnico e evoluiu rapidamente para o
                  desenvolvimento full-stack — um caminho construído com consistência,
                  curiosidade e entrega real de valor.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="glass rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet/15 border border-violet/30 flex items-center justify-center">
                  <Cpu size={18} className="text-violet" />
                </div>
                <h2 className="text-xl font-bold text-ink">O Que Me Move</h2>
              </div>
              <ul className="space-y-4">
                {[
                  {
                    title: "Sistemas que Funcionam em Produção",
                    desc: "Não basta funcionar no localhost. Entrego código que escala, que é seguro e que a equipe consegue manter.",
                  },
                  {
                    title: "Domínio do Stack Completo",
                    desc: "Backend com Java/Spring Boot, mobile com Flutter, frontend moderno com Vue.js e Next.js — transito entre camadas com conforto.",
                  },
                  {
                    title: "Integrações Empresariais Complexas",
                    desc: "SAP, Omie, ERPs legados. Tenho experiência real integrando sistemas críticos de negócio que poucos desenvolvedores conhecem por dentro.",
                  },
                  {
                    title: "Evolução Contínua",
                    desc: "Cursando Análise e Desenvolvimento de Sistemas na UNINTER. Aprendizado constante não é opção — é parte do trabalho.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <div className="mt-1 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    <div>
                      <span className="text-ink font-semibold text-sm">{item.title} — </span>
                      <span className="text-muted text-sm">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        {/* Skills grid */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-10">
            <span className="chip mb-3 inline-block">Stack Técnico</span>
            <h2 className="text-3xl font-black tracking-tighter text-ink">
              Habilidades & Especialidades
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillGroups.map((group, i) => {
              const Icon = iconMap[group.icon] ?? Server;
              return (
                <AnimatedSection key={group.category} delay={i * 60}>
                  <div className="glass rounded-xl p-5 h-full hover:border-accent/20 transition-all duration-300 group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <Icon size={15} className="text-accent" />
                      </div>
                      <h3 className="text-sm font-bold text-ink">{group.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-2 py-0.5 rounded bg-surface2 text-muted border border-white/5"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Education & Certifications */}
        <div className="grid md:grid-cols-2 gap-8">
          <AnimatedSection direction="left">
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <GraduationCap size={18} className="text-accent" />
                </div>
                <h2 className="text-xl font-bold text-ink">Formação Acadêmica</h2>
              </div>
              <div className="space-y-5">
                {education.map((edu) => (
                  <div key={edu.school} className="border-l-2 border-border pl-4 hover:border-accent/50 transition-colors">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-ink font-semibold text-sm">{edu.school}</p>
                      {edu.note && (
                        <span className="chip text-[10px] py-0">{edu.note}</span>
                      )}
                    </div>
                    <p className="text-muted text-sm mt-0.5">{edu.degree}</p>
                    <p className="text-muted2 text-xs mt-0.5 font-mono">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet/15 border border-violet/30 flex items-center justify-center">
                  <Award size={18} className="text-violet" />
                </div>
                <h2 className="text-xl font-bold text-ink">Certificações & Idiomas</h2>
              </div>
              <div className="space-y-3 mb-8">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-3 px-4 py-3 bg-surface2 rounded-lg border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-ink text-sm font-medium">{cert}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/5 pt-6">
                <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-3">Idiomas</h3>
                <div className="space-y-2">
                  {[
                    { lang: "Português", level: "Nativo", pct: 100 },
                    { lang: "Inglês", level: "Intermediário / Técnico", pct: 60 },
                  ].map(({ lang, level, pct }) => (
                    <div key={lang}>
                      <div className="flex justify-between mb-1">
                        <span className="text-ink text-sm font-medium">{lang}</span>
                        <span className="text-muted text-xs">{level}</span>
                      </div>
                      <div className="h-1.5 bg-surface2 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-violet"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Numbers section */}
        <AnimatedSection className="mt-20">
          <div className="glass rounded-2xl p-10">
            <div className="text-center mb-10">
              <span className="chip mb-3 inline-block">Em Números</span>
              <h2 className="text-3xl font-black tracking-tighter text-ink">
                Trajetória em Dados
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "4+", label: "Anos na área de TI" },
                { value: "3+", label: "Anos em desenvolvimento" },
                { value: "3", label: "Stacks dominadas" },
                { value: "2", label: "Grandes empresas" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl font-black gradient-text mb-2">{stat.value}</div>
                  <div className="text-xs text-muted uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

      </div>
    </main>
  );
}
