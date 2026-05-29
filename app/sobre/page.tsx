"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useState } from "react";

// ─────────────────────────────────────────────
// DADOS DO TIME — edite aqui quando tiver as infos reais
// ─────────────────────────────────────────────
const teamMembers = [
  {
    id: 1,
    name: "Ana Lima",
    role: "Líder de Projeto",
    shortDesc: "Scrum Master e responsável pela coordenação geral do time.",
    avatar: { initials: "AL", bg: "#1d4ed8" },
    fullName: "Ana Carolina Lima",
    course: "Engenharia de Computação — Senac Santo Amaro",
    linkedin: "linkedin.com/in/ana-carolina-lima",
    github: "github.com/analima",
    bio: "Estudante de Engenharia de Computação com foco em gestão de projetos e desenvolvimento fullstack. Apaixonada por metodologias ágeis e boas práticas de engenharia de software.",
    projectRole:
      "Coordenou o time durante todo o ciclo de desenvolvimento, conduziu as cerimônias Scrum, definiu a arquitetura do sistema e foi responsável pelas principais integrações entre frontend e backend.",
    skills: ["Scrum", "Next.js", "Node.js", "TypeScript", "Liderança"],
  },
  {
    id: 2,
    name: "Bruno Santos",
    role: "Desenvolvedor Backend",
    shortDesc: "Responsável pela API RESTful e banco de dados.",
    avatar: { initials: "BS", bg: "#15803d" },
    fullName: "Bruno Henrique Santos",
    course: "Engenharia de Computação — Senac Santo Amaro",
    linkedin: "linkedin.com/in/bruno-santos",
    github: "github.com/bsantos",
    bio: "Desenvolvedor com foco em arquitetura de sistemas e segurança de APIs. Entusiasta de bancos de dados relacionais e boas práticas de desenvolvimento back-end.",
    projectRole:
      "Desenvolveu toda a camada de backend, incluindo os endpoints da API RESTful, modelagem do banco de dados e autenticação de usuários.",
    skills: ["Node.js", "Express", "PostgreSQL", "REST API", "TypeScript"],
  },
  {
    id: 3,
    name: "Carla Mendes",
    role: "Desenvolvedora Frontend",
    shortDesc: "Responsável pela interface e experiência do usuário.",
    avatar: { initials: "CM", bg: "#7c3aed" },
    fullName: "Carla Beatriz Mendes",
    course: "Engenharia de Computação — Senac Santo Amaro",
    linkedin: "linkedin.com/in/carla-mendes",
    github: "github.com/carlamendes",
    bio: "Apaixonada por design de interfaces e acessibilidade. Acredita que uma boa UX é o diferencial de qualquer produto digital.",
    projectRole:
      "Desenvolveu as telas do sistema utilizando Next.js e Tailwind CSS, garantindo responsividade, acessibilidade e consistência visual em toda a aplicação.",
    skills: ["React", "Next.js", "Tailwind CSS", "Figma", "Acessibilidade"],
  },
  {
    id: 4,
    name: "Diego Costa",
    role: "Designer UI/UX",
    shortDesc: "Responsável pela identidade visual e prototipagem.",
    avatar: { initials: "DC", bg: "#b45309" },
    fullName: "Diego Augusto Costa",
    course: "Engenharia de Computação — Senac Santo Amaro",
    linkedin: "linkedin.com/in/diego-costa",
    github: "github.com/diegocosta",
    bio: "Designer e desenvolvedor com interesse em branding e experiência do usuário. Criou a identidade visual Mardré Solutions do zero.",
    projectRole:
      "Criou o manual de identidade visual da marca, os protótipos no Figma e colaborou no desenvolvimento dos componentes visuais do frontend.",
    skills: ["Figma", "Branding", "Prototipagem", "UI Design", "CSS"],
  },
  {
    id: 5,
    name: "Eduardo Ferreira",
    role: "Analista de Requisitos",
    shortDesc: "Responsável pelo levantamento e documentação de requisitos.",
    avatar: { initials: "EF", bg: "#be123c" },
    fullName: "Eduardo Renato Ferreira",
    course: "Engenharia de Computação — Senac Santo Amaro",
    linkedin: "linkedin.com/in/eduardo-ferreira",
    github: "github.com/eferreira",
    bio: "Focado em engenharia de software e documentação técnica. Garante que as necessidades do cliente sejam traduzidas em especificações claras para o time.",
    projectRole:
      "Conduziu o levantamento de requisitos com as partes interessadas, elaborou o documento de requisitos funcionais e não funcionais, e realizou os testes de aceitação.",
    skills: ["UML", "BDD", "Testes", "Documentação", "Análise de Sistemas"],
  },
];

// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────
type TeamMember = (typeof teamMembers)[number];

// ─────────────────────────────────────────────
// Avatar placeholder
// ─────────────────────────────────────────────
function Avatar({ member, size = 80 }: { member: TeamMember; size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: member.avatar.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 900,
        fontSize: size * 0.3,
        color: "#ffffff",
        flexShrink: 0,
        border: "3px solid var(--color-primary-yellow)",
      }}
    >
      {member.avatar.initials}
    </div>
  );
}

// ─────────────────────────────────────────────
// Modal
// ─────────────────────────────────────────────
function MemberModal({
  member,
  onClose,
}: {
  member: TeamMember;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.65)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          maxWidth: "520px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            backgroundColor: "var(--color-primary-black)",
            borderRadius: "12px 12px 0 0",
            padding: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            borderBottom: "3px solid var(--color-primary-yellow)",
          }}
        >
          <Avatar member={member} size={72} />
          <div className="flex-1">
            <p
              style={{
                color: "var(--color-primary-yellow)",
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {member.role}
            </p>
            <h2
              style={{
                color: "#ffffff",
                fontSize: "1.25rem",
                fontWeight: 900,
                lineHeight: 1.2,
                marginTop: "2px",
              }}
            >
              {member.fullName}
            </h2>
            <p style={{ color: "#888888", fontSize: "0.75rem", marginTop: "4px" }}>
              {member.course}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              color: "#aaaaaa",
              fontSize: "1.5rem",
              lineHeight: 1,
              cursor: "pointer",
              alignSelf: "flex-start",
            }}
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Bio */}
          <div>
            <h3
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--color-primary-yellow)",
                marginBottom: "6px",
              }}
            >
              Sobre
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#444444", lineHeight: 1.6 }}>
              {member.bio}
            </p>
          </div>

          {/* Papel no projeto */}
          <div
            style={{
              backgroundColor: "var(--color-gray-light)",
              borderRadius: "8px",
              padding: "1rem",
              borderLeft: "4px solid var(--color-primary-yellow)",
            }}
          >
            <h3
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--color-primary-black)",
                marginBottom: "6px",
              }}
            >
              Papel no Projeto
            </h3>
            <p style={{ fontSize: "0.875rem", color: "#555555", lineHeight: 1.6 }}>
              {member.projectRole}
            </p>
          </div>

          {/* Skills */}
          <div>
            <h3
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--color-primary-yellow)",
                marginBottom: "8px",
              }}
            >
              Habilidades
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    backgroundColor: "var(--color-primary-black)",
                    color: "var(--color-primary-yellow)",
                    borderRadius: "4px",
                    padding: "3px 10px",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: "12px" }}>
            <a
              href={`https://${member.linkedin}`}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "0.8rem",
                color: "#0077b5",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              LinkedIn ↗
            </a>
            <a
              href={`https://${member.github}`}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: "0.8rem",
                color: "var(--color-primary-black)",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Página
// ─────────────────────────────────────────────
export default function SobrePage() {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "#ffffff" }}>
      <Header />

      {selected && (
        <MemberModal member={selected} onClose={() => setSelected(null)} />
      )}

      <main className="flex-1 flex flex-col">

        {/* ── BANNER ── */}
        <section
          className="py-16 px-6 text-center"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <h1 className="text-4xl font-black" style={{ color: "#ffffff" }}>
            Sobre{" "}
            <span style={{ color: "var(--color-primary-yellow)" }}>Nós</span>
          </h1>
          <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "#888888" }}>
            Somos um grupo de estudantes de Engenharia de Computação da Senac Santo Amaro, responsáveis
            pelo desenvolvimento do MARDRÉ — Módulo Autônomo de Reconhecimento e Distribuição Robotizada de Elementos.
          </p>
          <div
            className="w-16 h-1 rounded mx-auto mt-6"
            style={{ backgroundColor: "var(--color-primary-yellow)" }}
          />
        </section>

        {/* ── FOTO DO GRUPO ── */}
        <section
          className="py-16 px-6"
          style={{
            backgroundColor: "#111111",
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(245,180,0,0.07) 0px, rgba(245,180,0,0.07) 1px, transparent 1px, transparent 50%)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
            <h2 className="text-2xl font-black text-center" style={{ color: "#ffffff" }}>
              O Time
            </h2>

            {/* Placeholder para foto do grupo — substitua por <Image> quando tiver a foto real */}
            <div
              style={{
                width: "100%",
                maxWidth: "720px",
                height: "320px",
                backgroundColor: "#d1d5db",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "3px dashed var(--color-primary-yellow)",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "2.5rem" }}>📸</span>
              <span style={{ color: "#666666", fontSize: "0.9rem", fontWeight: 600 }}>
                Foto do grupo — adicionar imagem real aqui
              </span>
              <span style={{ color: "#999999", fontSize: "0.75rem" }}>
                Substitua este bloco por: &lt;Image src=&quot;/img/foto-grupo.jpg&quot; /&gt;
              </span>
            </div>
          </div>
        </section>

        {/* ── CARDS INDIVIDUAIS ── */}
        <section
          className="py-16 px-6"
          style={{
            backgroundColor: "#fafaf8",
            backgroundImage:
              "radial-gradient(circle, #d8d8d8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black text-center mb-10" style={{ color: "var(--color-primary-black)" }}>
              Conheça cada{" "}
              <span style={{ color: "var(--color-primary-yellow)" }}>integrante</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {teamMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelected(member)}
                  className="text-left rounded-xl p-6 flex flex-col items-center gap-4 transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-gray-light)",
                    border: "2px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.border =
                      "2px solid var(--color-primary-yellow)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 8px 24px rgba(245,180,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.border = "2px solid transparent";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  {/* Placeholder foto individual — substitua por <Image> quando tiver */}
                  <Avatar member={member} size={80} />

                  <div className="text-center">
                    <p
                      style={{
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "var(--color-primary-yellow)",
                        marginBottom: "2px",
                      }}
                    >
                      {member.role}
                    </p>
                    <h3 className="font-bold text-base" style={{ color: "var(--color-primary-black)" }}>
                      {member.name}
                    </h3>
                    <p className="text-sm mt-2" style={{ color: "#666666", lineHeight: 1.5 }}>
                      {member.shortDesc}
                    </p>
                  </div>

                  <span
                    className="text-xs font-semibold mt-auto"
                    style={{ color: "var(--color-primary-yellow)" }}
                  >
                    Ver perfil →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
