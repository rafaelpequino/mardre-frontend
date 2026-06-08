"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useState, useEffect } from "react";

// ─────────────────────────────────────────────
// DADOS DO TIME — edite aqui quando tiver as infos reais
// ─────────────────────────────────────────────
const teamMembers = [
  {
    id: 1,
    name: "André Richard",
    role: "Projetista",
    shortDesc: "Responsável pela prototipagem, modelagem 3D e montagem física.",
    photo: "/img/members/andre.jpeg",
    fullName: "André Richard Sanches",
    linkedin: "https://www.linkedin.com/in/andrerichardsanches/",
    bio: "Com foco em prototipagem e modelagem 3D, combina criatividade e precisão técnica para transformar ideias em protótipos concretos. Especialista no uso de ferramentas CAD e equipamentos de fabricação digital.",
    projectRole:
      "Realizou a modelagem 3D, utilizando softwares CAD, e a montagem física, utilizando máquina de corte a laser, impressora 3D e ferramentas manuais.",
    skills: ["CAD", "Modelagem 3D", "Prototipagem", "Montagem Física", "Solidworks"],
  },
  {
    id: 2,
    name: "Fernanda Rodrigues",
    role: "Analista de Dados",
    shortDesc: "Responsável pelo dashboard e tratamento de dados.",
    photo: "/img/members/fernanda.jpeg",
    fullName: "Fernanda Rodrigues Nascimento",
    linkedin: "https://www.linkedin.com/in/fernanda-rodrigues-nascimento/",
    bio: "Especialista em análise de dados e visualização de informações, com habilidade em transformar dados brutos em insights acionáveis. Focada em apoiar decisões estratégicas com precisão e clareza.",
    projectRole:
      "Criou o dashboard e implementou o tratamento de dados, garantindo a precisão e a relevância das informações apresentadas.",
    skills: ["Power BI", "Dados", "Excel", "SQL", "Liderança"],
  },
  {
    id: 3,
    name: "Higor Cabral",
    role: "Eletrônica",
    shortDesc: "Responsável pelo hardware e circuito eletrônico.",
    photo: "/img/members/higor.jpeg",
    fullName: "Higor Cabral Cavalcante",
    linkedin: "https://www.linkedin.com/in/higor-cabral-167b52227/",
    bio: "Especialista em eletrônica e desenvolvimento de circuitos, com foco em soluções eficientes para sistemas embarcados. Comprometido com a qualidade e a inovação em cada etapa do projeto.",
    projectRole:
      "Desenvolveu o circuito eletrônico, incluindo a seleção de componentes, a criação do layout da placa e a montagem no modelo físico.",
    skills: ["Eletrônica", "Circuitos", "Prototipagem", "Montagem Física", "Componentes Eletrônicos"],
  },
  {
    id: 4,
    name: "Pedro Alves",
    role: "Analista de Processos",
    shortDesc: "Responsável pela documentação e definição de processos.",
    photo: "/img/members/pedro.jpeg",
    fullName: "Pedro Alves de Souza Moraes",
    linkedin: "https://www.linkedin.com/in/pedroalvessouza/",
    bio: "Com experiência em documentação e definição de processos, atua como ponto de organização e clareza dentro da equipe. Focado em garantir a eficiência operacional e a rastreabilidade das informações.",
    projectRole:
      "Documentou e definiu os processos do projeto, elaborando relatórios, fluxogramas e diagramas que garantiram a eficiência e organização da equipe.",
    skills: ["Fluxograma", "Documentação", "Diagramas", "Organização", "Office"],
  },
  {
    id: 5,
    name: "Rafael Pequino",
    role: "Analista de TI",
    shortDesc: "Responsável pelo desenvolvimento do software.",
    photo: "/img/members/rafael.png",
    fullName: "Rafael Pequino Freire",
    linkedin: "https://www.linkedin.com/in/rafael-pequino-7b5b82209/",
    bio: "Desenvolvedor com experiência em análise e desenvolvimento de sistemas, atuando do front-end ao back-end. Busca soluções limpas, eficientes e de fácil manutenção.",
    projectRole:
      "Desenvolveu e aplicou o software do projeto, incluindo interface, banco de dados e integração com APIs.",
    skills: ["React.js", "C#", "SQL", "Clean Code", "Análise de Sistemas"],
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
    <img
      src={member.photo}
      alt={member.name}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        flexShrink: 0,
        border: "3px solid var(--color-primary-yellow)",
      }}
    />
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
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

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
              href={member.linkedin}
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
          className="pt-16 pb-4 px-6 text-center"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <h1 className="text-4xl font-black" style={{ color: "#ffffff" }}>
            Sobre{" "}
            <span style={{ color: "var(--color-primary-yellow)" }}>Nós</span>
          </h1>
          <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "#888888" }}>
            Somos um grupo de estudantes do 5º semestre de Engenharia de Computação da Senac Santo Amaro, responsáveis pelo projeto <strong>Mardré Solution</strong>
          </p>
          <div
            className="w-16 h-1 rounded mx-auto mt-6"
            style={{ backgroundColor: "var(--color-primary-yellow)" }}
          />
        </section>

        {/* ── FOTO DO GRUPO ── */}
        <section
          className="pt-4 pb-16 px-6"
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

            <img
              src="/img/members/all.png"
              alt="Foto do grupo"
              style={{
                width: "100%",
                maxWidth: "720px",
                borderRadius: "12px",
                objectFit: "cover",
                border: "3px solid var(--color-primary-yellow)",
              }}
            />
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


