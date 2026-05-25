import Hero from "@/components/Hero";
import AnimatedSection from "@/components/AnimatedSection";
import LinkedInIcon from "@/components/LinkedInIcon";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import { ArrowRight, MapPin, Calendar, Clock } from "lucide-react";

export default function HomePage() {
  const featuredPosts = blogPosts.slice(0, 3);
  const currentRoles = experience.filter((e) => e.current);
  const recentExp = experience.slice(0, 4);

  return (
    <>
      <Hero />

      {/* What I Do */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <span className="chip mb-4 inline-block">Expertise</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-ink">
              O Que Construo
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                title: "Backend & APIs",
                desc: "APIs RESTful robustas e escaláveis com Java e Spring Boot. De microsserviços a sistemas monolíticos legados — entrego com qualidade e segurança em produção.",
                tags: ["Java", "Spring Boot", "REST API", "PostgreSQL"],
              },
              {
                num: "02",
                title: "Mobile com Flutter",
                desc: "Aplicativos cross-platform de alta performance para iOS e Android usando Flutter e Dart. Novas funcionalidades, correção de bugs e integração com APIs corporativas.",
                tags: ["Flutter", "Dart", "iOS", "Android"],
              },
              {
                num: "03",
                title: "Integrações Empresariais",
                desc: "Conexão entre sistemas críticos de negócio: SAP, Omie, ERP legado e soluções modernas. Do mapeamento de requisitos ao deploy em produção.",
                tags: ["SAP", "Omie", "Docker", "Enterprise"],
              },
            ].map((item) => (
              <AnimatedSection key={item.num}>
                <div className="glass rounded-2xl p-7 h-full hover:border-accent/20 transition-all duration-300 group">
                  <div className="text-5xl font-black gradient-text mb-5 leading-none">{item.num}</div>
                  <h3 className="text-xl font-bold text-ink mb-3">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-5">{item.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded bg-surface2 text-muted border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Skills strip */}
      <section className="py-16 border-t border-white/5 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="text-center mb-10">
            <span className="chip mb-4 inline-block">Stack Técnico</span>
            <h2 className="text-3xl font-black tracking-tighter text-ink">Habilidades Core</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {skillGroups.slice(0, 8).map((group, i) => (
              <AnimatedSection key={group.category} delay={i * 50}>
                <div className="glass rounded-lg p-4 border border-white/5 hover:border-accent/20 transition-colors">
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">{group.category}</p>
                  <p className="text-muted text-xs leading-relaxed">{group.skills.slice(0, 3).join(" · ")}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/about" className="text-sm text-muted hover:text-accent transition-colors inline-flex items-center gap-1">
              Ver habilidades completas <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Experience */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="chip mb-3 inline-block">Experiência</span>
              <h2 className="text-4xl font-black tracking-tighter text-ink">Cargos Recentes</h2>
            </div>
            <Link href="/career" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors">
              Timeline completa <ArrowRight size={13} />
            </Link>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-5">
            {recentExp.map((exp, i) => (
              <AnimatedSection key={`${exp.company}-${i}`} delay={i * 60}>
                <div className="glass rounded-xl p-6 h-full hover:border-accent/20 transition-all duration-300">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-ink font-bold text-sm">{exp.company}</h3>
                        {exp.current && <span className="chip text-[10px] py-0">Now</span>}
                      </div>
                      <p className="text-accent text-sm font-medium mt-0.5">{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted2 font-mono mb-4 flex-wrap">
                    <span className="flex items-center gap-1"><Calendar size={10} /> {exp.period}</span>
                    <span className="flex items-center gap-1"><MapPin size={10} /> {exp.location}</span>
                  </div>
                  {exp.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-surface2 text-muted border border-white/5">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="chip mb-3 inline-block">Escrita</span>
              <h2 className="text-4xl font-black tracking-tighter text-ink">Últimos Artigos</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors">
              Todos os artigos <ArrowRight size={13} />
            </Link>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-5">
            {featuredPosts.map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 70}>
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="glass rounded-xl p-6 h-full flex flex-col hover:border-accent/20 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4 text-xs text-muted2 font-mono">
                      <div className="flex items-center gap-1.5"><Calendar size={10} />
                        {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </div>
                      <span>·</span>
                      <div className="flex items-center gap-1.5"><Clock size={10} /> {post.readTime}</div>
                    </div>
                    <h3 className="text-ink font-bold leading-snug mb-3 group-hover:text-accent transition-colors duration-200">
                      {post.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed flex-1 mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center gap-1 text-accent text-xs font-semibold mt-auto pt-3 border-t border-white/5">
                      Read <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </article>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <div className="glass rounded-2xl p-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10"
                style={{ background: "radial-gradient(ellipse at center, #00d4ff 0%, transparent 70%)" }} />
              <div className="relative z-10">
                <span className="chip mb-5 inline-block">Aberto a Oportunidades</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-ink mb-4">
                  Vamos Construir Algo
                  <span className="gradient-text"> Juntos</span>
                </h2>
                <p className="text-muted max-w-lg mx-auto mb-8 leading-relaxed">
                  Posições de desenvolvedor full-stack, backend Java/Spring Boot ou mobile Flutter.
                  Aberto a trabalho remoto ou presencial em Salvador.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="mailto:fernn65@hotmail.com"
                    className="px-8 py-3.5 bg-accent text-bg font-semibold rounded hover:bg-accent-dim transition-colors inline-flex items-center gap-2"
                  >
                    Entrar em Contato <ArrowRight size={15} />
                  </a>
                  <a
                    href="https://linkedin.com/in/fernandoaugusto-gnoatto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3.5 glass border border-white/10 text-ink font-semibold rounded hover:border-accent/40 hover:text-accent transition-all"
                  >
                    <LinkedInIcon size={16} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
