import Image from "next/image";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import InitiateButton from "@/app/components/InitiateButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <Header />

      <main className="flex-1 flex flex-col">

        {/* ── HERO ── */}
        <section
          className="flex flex-col items-center justify-center px-6 py-24 text-center"
          style={{
            backgroundColor: "#ffffff",
            backgroundImage:
              "radial-gradient(circle, #d8d8d8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        >
          <div className="flex flex-col items-center gap-8 max-w-2xl">
            <Image
              src="/img/logo-nova-sf.png"
              alt="Mardré Solutions Logo"
              width={200}
              height={200}
              priority
              style={{ objectFit: "contain" }}
            />

            <div>
              <h1 className="text-5xl font-black tracking-tight" style={{ color: "var(--color-primary-black)" }}>
                MARDRÉ{" "}
                <span style={{ color: "var(--color-primary-yellow)" }}>SOLUTIONS</span>
              </h1>
              <p className="mt-3 text-lg" style={{ color: "#666666" }}>
                Módulo Autônomo de Reconhecimento e Distribuição Robotizada de Elementos
              </p>
            </div>

            <div className="w-16 h-1 rounded" style={{ backgroundColor: "var(--color-primary-yellow)" }} />

            <InitiateButton />
          </div>
        </section>

        {/* ── FEATURES STRIP ── */}
        <section
          className="py-14 px-6"
          style={{
            backgroundColor: "#111111",
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(245,180,0,0.07) 0px, rgba(245,180,0,0.07) 1px, transparent 1px, transparent 50%)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { icon: "▲", label: "Hardware Integrado", desc: "Sensores, atuadores e módulos embarcados operando em conjunto com o software." },
              { icon: "◆", label: "Reconhecimento Autônomo", desc: "Identificação e classificação de elementos sem intervenção humana." },
              { icon: "●", label: "Dashboard Power BI", desc: "Visualização em tempo real de dados operacionais e indicadores de desempenho." },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-3">
                <span className="text-2xl font-bold" style={{ color: "var(--color-primary-yellow)" }}>
                  {item.icon}
                </span>
                <h3 className="font-bold text-base" style={{ color: "#ffffff" }}>
                  {item.label}
                </h3>
                <p className="text-sm" style={{ color: "#aaaaaa" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── POR QUE A MARDRÉ? ── */}
        <section
          className="py-20 px-6"
          style={{
            backgroundColor: "#fafaf8",
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.045) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black" style={{ color: "var(--color-primary-black)" }}>
                Por que a{" "}
                <span style={{ color: "var(--color-primary-yellow)" }}>Mardré?</span>
              </h2>
              <p className="mt-3 text-sm" style={{ color: "#666666" }}>
                Um sistema completo de engenharia, integrando hardware, software e inteligência de dados.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Sistema embarcado",
                  desc: "Hardware projetado e fabricado pelo time: microcontroladores, sensores e estrutura física modelada em 3D.",
                },
                {
                  title: "Software full-stack",
                  desc: "API RESTful, banco de dados relacional e interface web moderna integrados ao módulo físico.",
                },
                {
                  title: "Modelagem 3D",
                  desc: "Estrutura do módulo projetada com CAD e impressa em 3D, garantindo precisão dimensional e encaixe dos componentes.",
                },
                {
                  title: "Inteligência com Power BI",
                  desc: "Dashboard analítico conectado ao sistema, exibindo KPIs operacionais e histórico de distribuição em tempo real.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg p-6 flex flex-col gap-2"
                  style={{
                    backgroundColor: "var(--color-gray-light)",
                    borderLeft: "4px solid var(--color-primary-yellow)",
                  }}
                >
                  <h4 className="font-bold text-base" style={{ color: "var(--color-primary-black)" }}>
                    {card.title}
                  </h4>
                  <p className="text-sm" style={{ color: "#555555" }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── NÚMEROS ── */}
        <section
          className="py-16 px-6"
          style={{
            backgroundColor: "var(--color-primary-black)",
            backgroundImage:
              "radial-gradient(circle, rgba(245,180,0,0.18) 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "5", label: "Integrantes" },
              { value: "6+", label: "Meses de Projeto" },
              { value: "3", label: "Frentes: SW · HW · BI" },
              { value: "∞", label: "Café consumido" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-4xl font-black" style={{ color: "var(--color-primary-yellow)" }}>
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-widest" style={{ color: "#888888" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section
          className="py-20 px-6 text-center"
          style={{
            backgroundColor: "#111111",
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(245,180,0,0.06) 0px, rgba(245,180,0,0.06) 1px, transparent 1px, transparent 50%)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="max-w-xl mx-auto flex flex-col items-center gap-6">
            <h2 className="text-3xl font-black" style={{ color: "#ffffff" }}>
              Pronto para começar?
            </h2>
            <p className="text-sm" style={{ color: "#aaaaaa" }}>
              Acesse o sistema e tenha controle total do seu estoque agora mesmo.
            </p>
            <InitiateButton />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

