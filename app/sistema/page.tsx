"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useRouter } from "next/navigation";

export default function SistemaHome() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main
        className="flex-1 flex flex-col items-center justify-center p-8 gap-12"
        style={{ backgroundColor: "var(--color-primary-black)" }}
      >
        <div className="text-center">
          <h1 className="text-4xl font-black text-white mb-2 tracking-wide">
            MARDRÉ{" "}
            <span style={{ color: "var(--color-primary-yellow)" }}>SOLUTIONS</span>
          </h1>
          <p className="text-gray-400 text-base tracking-widest uppercase">
            Painel do Sistema
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-2xl">
          {/* Card Matéria Prima */}
          <button
            onClick={() => router.push("/materia-prima")}
            className="group flex flex-col items-center justify-center gap-4 p-10 rounded-2xl border-2 transition-all cursor-pointer"
            style={{
              borderColor: "var(--color-primary-yellow)",
              backgroundColor: "rgba(245,180,0,0.04)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(245,180,0,0.12)";
              e.currentTarget.style.boxShadow = "0 0 32px rgba(245,180,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(245,180,0,0.04)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
              style={{ backgroundColor: "rgba(245,180,0,0.15)", border: "2px solid var(--color-primary-yellow)" }}
            >
              🧱
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-white mb-1">Matéria Prima</h2>
              <p className="text-sm text-gray-400">
                Cadastrar, editar e excluir matérias-primas
              </p>
            </div>
            <span
              className="text-sm font-semibold tracking-wider uppercase"
              style={{ color: "var(--color-primary-yellow)" }}
            >
              Acessar →
            </span>
          </button>

          {/* Card Processamento */}
          <button
            onClick={() => router.push("/processamento")}
            className="group flex flex-col items-center justify-center gap-4 p-10 rounded-2xl border-2 transition-all cursor-pointer"
            style={{
              borderColor: "var(--color-primary-yellow)",
              backgroundColor: "rgba(245,180,0,0.04)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(245,180,0,0.12)";
              e.currentTarget.style.boxShadow = "0 0 32px rgba(245,180,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(245,180,0,0.04)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
              style={{ backgroundColor: "rgba(245,180,0,0.15)", border: "2px solid var(--color-primary-yellow)" }}
            >
              ⚙️
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-white mb-1">Processamento</h2>
              <p className="text-sm text-gray-400">
                Visualizar, editar e excluir registros de processamento
              </p>
            </div>
            <span
              className="text-sm font-semibold tracking-wider uppercase"
              style={{ color: "var(--color-primary-yellow)" }}
            >
              Acessar →
            </span>
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}


