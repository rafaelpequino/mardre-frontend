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
    title: "Levantamento de Requisitos",
    period: "Março 2025",
    description:
      "Definição do escopo do sistema completo (hardware + software + BI). Identificação das necessidades operacionais, entrevistas com potenciais usuários e análise de processos de distribuição manual existentes.",
    deliverables: [
      "Documento de Requisitos Funcionais e Não Funcionais",
      "Mapa de stakeholders e fluxo operacional atual",
      "Definição do escopo: módulo físico, API, frontend e dashboard",
      "Backlog inicial do projeto",
    ],
    hasImage: true,
    imageLabel: "Diagrama de Casos de Uso — adicionar imagem real",
    imageFile: "/img/projeto-requisitos.jpg",
  },
  {
    id: 2,
    phase: "Fase 02",
    title: "Modelagem 3D e Projeto de Hardware",
    period: "Março – Abril 2025",
    description:
      "Projeto e modelagem CAD da estrutura física do módulo autônomo. Seleção de componentes eletrônicos (microcontroladores, sensores de presença, encoders e atuadores), esquemáticos de circuito e prototipagem em impressão 3D.",
    deliverables: [
      "Modelo CAD 3D do módulo (arquivos .STL / .STEP)",
      "Esquemático elétrico e lista de materiais (BOM)",
      "Protótipo físico impresso em 3D",
      "Documentação de montagem e encaixe dos componentes",
    ],
    hasImage: true,
    imageLabel: "Modelo 3D do módulo — adicionar imagem real",
    imageFile: "/img/projeto-modelagem3d.jpg",
  },
  {
    id: 3,
    phase: "Fase 03",
    title: "Firmware e Integração de Hardware",
    period: "Abril 2025",
    description:
      "Desenvolvimento do firmware embarcado para controle dos sensores e atuadores. Implementação da lógica de reconhecimento e distribuição autônoma de elementos, comunicação serial com o backend e calibração dos componentes físicos.",
    deliverables: [
      "Firmware embarcado funcional",
      "Lógica de reconhecimento e classificação de elementos",
      "Comunicação serial / MQTT com o backend",
      "Relatório de calibração dos sensores",
    ],
    hasImage: true,
    imageLabel: "Diagrama de circuito e firmware — adicionar imagem real",
    imageFile: "/img/projeto-firmware.jpg",
  },
  {
    id: 4,
    phase: "Fase 04",
    title: "Desenvolvimento do Backend",
    period: "Abril – Maio 2025",
    description:
      "Implementação da API RESTful com Node.js e Express para receber os dados do módulo físico, registrá-los no banco de dados PostgreSQL e disponibilizá-los ao frontend e ao Power BI.",
    deliverables: [
      "API RESTful documentada (endpoints de operação, histórico e status)",
      "Banco de dados modelado e migrado",
      "Autenticação JWT implementada",
      "Conector de dados para o Power BI",
    ],
    hasImage: true,
    imageLabel: "Diagrama de arquitetura do sistema — adicionar imagem real",
    imageFile: "/img/projeto-backend.jpg",
  },
  {
    id: 5,
    phase: "Fase 05",
    title: "Desenvolvimento do Frontend",
    period: "Maio 2025",
    description:
      "Construção da interface web com Next.js, TypeScript e Tailwind CSS. Monitoramento em tempo real do módulo, histórico de operações e integração com o dashboard Power BI.",
    deliverables: [
      "Telas de login, painel de controle, histórico e configurações",
      "Componentes reutilizáveis e Design System da marca",
      "Integração completa com a API",
      "Embed do dashboard Power BI na interface",
    ],
    hasImage: true,
    imageLabel: "Capturas de tela do sistema — adicionar imagem real",
    imageFile: "/img/projeto-frontend.jpg",
  },
  {
    id: 6,
    phase: "Fase 06",
    title: "Dashboard Power BI",
    period: "Maio – Junho 2025",
    description:
      "Criação do dashboard analítico no Power BI conectado diretamente ao banco de dados. Visualização de KPIs operacionais, volume de distribuições, tempo de ciclo, taxa de acerto do reconhecimento e histórico por período.",
    deliverables: [
      "Dashboard Power BI publicado e embarcado no sistema",
      "Relatórios de KPIs operacionais",
      "Conexão live com o banco de dados PostgreSQL",
      "Documentação dos indicadores monitorados",
    ],
    hasImage: true,
    imageLabel: "Dashboard Power BI — adicionar imagem real",
    imageFile: "/img/projeto-powerbi.jpg",
  },
  {
    id: 7,
    phase: "Fase 07",
    title: "Testes, Integração e Validação",
    period: "Junho 2025",
    description:
      "Testes integrados de todo o sistema: hardware, firmware, API, frontend e dashboard. Validação do ciclo completo de operação autônoma do módulo e coleta de métricas de desempenho.",
    deliverables: [
      "Relatório de testes integrados (HW + SW)",
      "Métricas de precisão do reconhecimento",
      "Registro e correção de falhas",
      "Validação do ciclo completo de operação",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
  {
    id: 8,
    phase: "Fase 08",
    title: "Apresentação Final",
    period: "Junho 2025",
    description:
      "Preparação e apresentação do projeto completo para a banca avaliadora da Senac Santo Amaro. Demonstração ao vivo do módulo autônomo em operação, defesa das decisões técnicas de hardware, software e BI, e entrega da documentação.",
    deliverables: [
      "Apresentação de slides técnica",
      "Demonstração ao vivo do sistema integrado",
      "Documentação técnica completa",
      "Repositório público no GitHub",
    ],
    hasImage: false,
    imageLabel: "",
    imageFile: "",
  },
];

// ─────────────────────────────────────────────
// Placeholder de imagem
// ─────────────────────────────────────────────
function ImagePlaceholder({ label }: { label: string }) {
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

                    {/* Imagem placeholder */}
                    {stage.hasImage && (
                      <div className="mt-5">
                        <ImagePlaceholder label={stage.imageLabel} />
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
