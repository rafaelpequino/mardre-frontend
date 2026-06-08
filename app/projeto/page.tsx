import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

// ─────────────────────────────────────────────
// DADOS DO PROJETO — edite aqui quando tiver as infos reais
// ─────────────────────────────────────────────

const projectOverview = {
  name: "MARDRÉ — Módulo Autônomo de Reconhecimento e Distribuição Robotizada de Elementos",
  period: "Março – Junho 2025",
  institution: "Senac Santo Amaro — Engenharia de Computação",
  summary:
    "O MARDRÉ é um sistema completo de engenharia que integra hardware embarcado, software full-stack e inteligência de dados. O módulo físico, projetado em CAD e impresso em 3D, utiliza sensores e atuadores controlados por microcontroladores para reconhecer e distribuir elementos de forma autônoma. Os dados operacionais são registrados em uma API RESTful e visualizados em um dashboard Power BI em tempo real.",
  stack: ["Next.js 16", "TypeScript", "Node.js", "PostgreSQL", "REST API", "Power BI", "CAD / Impressão 3D", "Microcontroladores", "Sensores & Atuadores"],
};

const projectStages = [
  {
    id: 1,
    phase: "Fase 01",
    title: "Brainstorm e Planejamento do Projeto",
    period: "Março 2025",
    description:
      "Alinhamento inicial da equipe para definir a proposta do projeto, organizar o cronograma de execução e distribuir as primeiras responsabilidades entre os integrantes.",
    deliverables: [
      "Definição inicial da proposta do projeto",
      "Cronograma macro de execução",
      "Distribuição inicial de responsabilidades",
      "Planejamento geral das etapas",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 2,
    phase: "Fase 02",
    title: "Definição do Produto e do Fluxo",
    period: "Março 2025",
    description:
      "Definição do funcionamento do produto e construção do fluxo operacional do processo, detalhando como o sistema físico e digital iria atuar desde a entrada até a saída das informações.",
    deliverables: [
      "Fluxograma do processo",
      "Definição funcional do produto",
      "Mapeamento do funcionamento geral do sistema",
      "Visão inicial da integração entre hardware e software",
    ],
    hasImage: true,
    imageLabel: "Definição do produto e do fluxo",
    imageFile: "/img/step-by-step/01.jpg",
  },
  {
    id: 3,
    phase: "Fase 03",
    title: "Planejamento Técnico e Levantamento de Custos",
    period: "Março 2025",
    description:
      "Levantamento dos componentes necessários, análise de viabilidade técnica e financeira e organização dos recursos necessários para execução do projeto.",
    deliverables: [
      "Levantamento de materiais e componentes",
      "Estimativa de custos do projeto",
      "Planejamento técnico inicial",
      "Análise de viabilidade de execução",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 4,
    phase: "Fase 04",
    title: "Compra de Materiais",
    period: "Março 2025",
    description:
      "Aquisição dos materiais e componentes definidos no planejamento para viabilizar a montagem física, eletrônica e estrutural do protótipo.",
    deliverables: [
      "Compra dos componentes eletrônicos",
      "Compra dos materiais estruturais",
      "Organização dos itens adquiridos",
      "Base física para início da montagem",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 5,
    phase: "Fase 05",
    title: "Criação da Identidade Visual",
    period: "Março 2025",
    description:
      "Desenvolvimento da identidade visual do projeto, incluindo definição de nome, conceito visual, cores e elementos gráficos para uso nas interfaces e materiais de apresentação.",
    deliverables: [
      "Definição da identidade visual do projeto",
      "Paleta de cores e tipografia",
      "Elementos gráficos da marca",
      "Base visual para interface e apresentação",
    ],
    hasImage: true,
    imageLabel: "Criação da identidade visual",
    imageFile: "/img/step-by-step/02.jpeg",
  },
  {
    id: 6,
    phase: "Fase 06",
    title: "Modelagem e Adaptação do Protótipo Anterior",
    period: "Março – Abril 2025",
    description:
      "Aproveitamento e adaptação de uma modelagem anterior como base para o novo projeto, com ajustes estruturais e funcionais voltados ao novo contexto do sistema.",
    deliverables: [
      "Adaptação do protótipo anterior",
      "Revisão estrutural da modelagem",
      "Ajustes para o novo funcionamento",
      "Preparação da base física do projeto",
    ],
    hasImage: true,
    imageLabel: "Modelagem e adaptação do protótipo anterior",
    imageFile: "/img/step-by-step/03.jpeg",
  },
  {
    id: 7,
    phase: "Fase 07",
    title: "Construção Física da Balança, Esteira, Câmera e Leitor",
    period: "Abril 2025",
    description:
      "Montagem das principais estruturas físicas do sistema, incluindo balança, esteira, suporte da câmera e leitor de código, formando a base operacional do protótipo.",
    deliverables: [
      "Construção física da balança",
      "Montagem da estrutura da esteira",
      "Instalação física da câmera",
      "Instalação e adaptação do leitor de código",
    ],
    hasImage: true,
    imageLabel: "Construção física da balança, esteira, câmera e leitor",
    imageFile: "/img/step-by-step/04.png",
  },
  {
    id: 8,
    phase: "Fase 08",
    title: "Montagem e Ajustes da Parte Eletrônica",
    period: "Abril – Maio 2025",
    description:
      "Montagem do circuito eletrônico, implementação da lógica de funcionamento e realização de ajustes de integração entre os dispositivos do sistema.",
    deliverables: [
      "Montagem virtual do circuito eletrônico",
      "Montagem física do circuito",
      "Criação da lógica e do código",
      "Integração e testes eletrônicos iniciais",
    ],
    hasImage: true,
    imageLabel: "Montagem e ajustes da parte eletrônica",
    imageFile: "/img/step-by-step/05.png",
  },
  {
    id: 9,
    phase: "Fase 09",
    title: "Estruturação do Banco de Dados",
    period: "Março – Abril 2025",
    description:
      "Planejamento e organização da base de dados necessária para registrar informações operacionais, indicadores e integração com os demais módulos do sistema.",
    deliverables: [
      "Estrutura inicial do banco de dados",
      "Definição das entidades e relacionamentos",
      "Base para integração com API e interface",
      "Organização dos dados do sistema",
    ],
    hasImage: true,
    imageLabel: "Estruturação do banco de dados",
    imageFile: "/img/step-by-step/06.png",
  },
  {
    id: 10,
    phase: "Fase 10",
    title: "Protótipo e Desenvolvimento da Interface",
    period: "Abril – Maio 2025",
    description:
      "Criação do protótipo visual e desenvolvimento da interface do sistema, com foco no acompanhamento do processo, visualização das informações e integração com os dados operacionais.",
    deliverables: [
      "Protótipo da nova interface",
      "Desenvolvimento da interface",
      "Integração com a API no frontend",
      "Visualização operacional do sistema",
    ],
    hasImage: true,
    imageLabel: "Protótipo e desenvolvimento da interface",
    imageFile: "/img/step-by-step/07.png",
  },
  {
    id: 11,
    phase: "Fase 11",
    title: "Desenvolvimento da API e Integração do Sistema",
    period: "Abril – Maio 2025",
    description:
      "Desenvolvimento da API responsável pela comunicação entre banco de dados, interface e demais componentes do sistema, garantindo integração entre as partes do projeto.",
    deliverables: [
      "Planejamento da API",
      "Desenvolvimento da comunicação com o banco",
      "Integração com o frontend",
      "Base de comunicação entre os módulos",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 12,
    phase: "Fase 12",
    title: "Criação dos Dashboards e Planilhas de Indicadores",
    period: "Maio 2025",
    description:
      "Desenvolvimento dos painéis de acompanhamento e planilhas de indicadores para apoiar a análise de custos, estoque e desempenho do sistema.",
    deliverables: [
      "Levantamento dos dados e indicadores",
      "Dashboard de indicadores",
      "Dashboard de custos e estoque",
      "Planilha GHG com evidências de custo",
    ],
    hasImage: true,
    imageLabel: "Criação dos dashboards e planilhas de indicadores",
    imageFile: "/img/step-by-step/08.png",
  },
  {
    id: 13,
    phase: "Fase 13",
    title: "Testes e Ajustes Gerais",
    period: "Maio – Junho 2025",
    description:
      "Realização de testes integrados em todas as frentes do projeto, com correções e ajustes necessários para garantir o funcionamento adequado do sistema físico e digital.",
    deliverables: [
      "Testes do sistema físico",
      "Testes da eletrônica",
      "Testes da interface e integração",
      "Ajustes gerais de funcionamento",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 14,
    phase: "Fase 14",
    title: "Elaboração do Artigo e do Banner",
    period: "Maio – Junho 2025",
    description:
      "Produção dos materiais acadêmicos e visuais de apresentação do projeto, consolidando os resultados, metodologia e identidade visual construída ao longo do semestre.",
    deliverables: [
      "Elaboração do artigo",
      "Produção do banner",
      "Organização dos resultados do projeto",
      "Preparação do conteúdo para apresentação",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 15,
    phase: "Fase 15",
    title: "Apresentação Final do Projeto",
    period: "Junho 2025",
    description:
      "Etapa final de apresentação do projeto concluído, demonstrando o funcionamento do sistema, os resultados obtidos e o desenvolvimento realizado pela equipe.",
    deliverables: [
      "Apresentação final do projeto",
      "Demonstração do sistema",
      "Exposição dos resultados obtidos",
      "Encerramento do semestre com entrega final",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
];

// ─────────────────────────────────────────────
// Placeholder de imagem
// ─────────────────────────────────────────────
function ImagePlaceholder({ label, src }: { label: string; src?: string }) {
  if (src) {
    return (
      <img
        src={src}
        alt={label}
        style={{
          width: "100%",
          borderRadius: "8px",
          objectFit: "cover",
          display: "block",
        }}
      />
    );
  }
  return (
    <div
      style={{
        width: "100%",
        height: "200px",
        backgroundColor: "#e5e7eb",
        borderRadius: "8px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        border: "2px dashed var(--color-primary-yellow)",
      }}
    >
      <span style={{ fontSize: "1.75rem" }}>🖼️</span>
      <span style={{ color: "#666666", fontSize: "0.75rem", textAlign: "center", padding: "0 12px" }}>
        {label}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────
// Página
// ─────────────────────────────────────────────
export default function ProjetoPage() {
  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "#ffffff" }}>
      <Header />

      <main className="flex-1 flex flex-col">

        {/* ── BANNER ── */}
        <section
          className="py-16 px-6 text-center"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <h1 className="text-4xl font-black" style={{ color: "#ffffff" }}>
            O{" "}
            <span style={{ color: "var(--color-primary-yellow)" }}>Projeto</span>
          </h1>
          <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "#888888" }}>
            Todas as etapas do desenvolvimento, da concepção à entrega final.
          </p>
          <div
            className="w-16 h-1 rounded mx-auto mt-6"
            style={{ backgroundColor: "var(--color-primary-yellow)" }}
          />
        </section>

        {/* ── VISÃO GERAL ── */}
        <section
          className="py-14 px-6"
          style={{
            backgroundColor: "#fafaf8",
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.045) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        >
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <h2 className="text-2xl font-black" style={{ color: "var(--color-primary-black)" }}>
              Visão Geral
            </h2>
            <p style={{ color: "#555555", lineHeight: 1.8, fontSize: "0.95rem" }}>
              {projectOverview.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Período", value: projectOverview.period },
                { label: "Instituição", value: projectOverview.institution },
                { label: "Metodologia", value: "Scrum / Agile" },
              ].map((info) => (
                <div
                  key={info.label}
                  className="rounded-lg p-4"
                  style={{
                    backgroundColor: "#ffffff",
                    borderLeft: "4px solid var(--color-primary-yellow)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--color-primary-yellow)",
                      marginBottom: "4px",
                    }}
                  >
                    {info.label}
                  </p>
                  <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--color-primary-black)" }}>
                    {info.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Stack */}
            <div>
              <p
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "#555555",
                  marginBottom: "8px",
                }}
              >
                Tecnologias Utilizadas
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {projectOverview.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      backgroundColor: "var(--color-primary-black)",
                      color: "var(--color-primary-yellow)",
                      borderRadius: "4px",
                      padding: "4px 12px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ETAPAS / TIMELINE ── */}
        <section className="py-16 px-6" style={{ backgroundColor: "#ffffff" }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-black mb-12" style={{ color: "var(--color-primary-black)" }}>
              Etapas do{" "}
              <span style={{ color: "var(--color-primary-yellow)" }}>Desenvolvimento</span>
            </h2>

            <div className="flex flex-col gap-0">
              {projectStages.map((stage, idx) => (
                <div key={stage.id} className="flex gap-6">
                  {/* Timeline column */}
                  <div className="flex flex-col items-center" style={{ minWidth: "40px" }}>
                    <div
                      style={{
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        backgroundColor: "var(--color-primary-yellow)",
                        border: "3px solid var(--color-primary-black)",
                        flexShrink: 0,
                        marginTop: "4px",
                      }}
                    />
                    {idx < projectStages.length - 1 && (
                      <div
                        style={{
                          width: "2px",
                          flex: 1,
                          backgroundColor: "#e5e7eb",
                          minHeight: "40px",
                          marginTop: "4px",
                        }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div
                    className="flex-1 rounded-xl p-6 mb-6"
                    style={{ backgroundColor: "var(--color-gray-light)" }}
                  >
                    <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
                      <span
                        style={{
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          color: "var(--color-primary-yellow)",
                          backgroundColor: "var(--color-primary-black)",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        {stage.phase}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "#888888", fontWeight: 600 }}>
                        {stage.period}
                      </span>
                    </div>

                    <h3
                      className="font-black text-lg mt-2"
                      style={{ color: "var(--color-primary-black)" }}
                    >
                      {stage.title}
                    </h3>

                    <p className="mt-2 text-sm" style={{ color: "#555555", lineHeight: 1.7 }}>
                      {stage.description}
                    </p>

                    {/* Entregas */}
                    <div className="mt-4">
                      <p
                        style={{
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          color: "#666666",
                          marginBottom: "6px",
                        }}
                      >
                        Entregas
                      </p>
                      <ul className="flex flex-col gap-1">
                        {stage.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2 text-sm"
                            style={{ color: "#444444" }}
                          >
                            <span style={{ color: "var(--color-primary-yellow)", fontWeight: 700 }}>
                              ▸
                            </span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Imagem */}
                    {stage.hasImage && (
                      <div className="mt-5">
                        <ImagePlaceholder label={stage.imageLabel} src={stage.imageFile || undefined} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── REPOSITÓRIO / CTA ── */}
        <section
          className="py-16 px-6 text-center"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <div className="max-w-xl mx-auto flex flex-col items-center gap-5">
            <h2 className="text-2xl font-black" style={{ color: "#ffffff" }}>
              Acesse o{" "}
              <span style={{ color: "var(--color-primary-yellow)" }}>Repositório</span>
            </h2>
            <p style={{ color: "#888888", fontSize: "0.9rem" }}>
              Todo o código-fonte está disponível publicamente no GitHub.
            </p>
            {/* Substitua o href pelo link real do repositório */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="px-10 py-3 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200"
              style={{
                backgroundColor: "var(--color-primary-yellow)",
                color: "var(--color-primary-black)",
              }}
            >
              Ver no GitHub ↗
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}


