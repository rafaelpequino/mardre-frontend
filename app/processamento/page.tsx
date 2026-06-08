"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { processamentoApi } from "@/app/services/processamentoApi";
import { materiaPrimaApi } from "@/app/services/materiaPrimaApi";
import type { Processamento } from "@/app/services/processamentoApi";
import type { MateriaPrima } from "@/app/services/materiaPrimaApi";

const formatDate = (dateStr: string) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? dateStr : d.toLocaleString("pt-BR");
};

const formatMs = (ms: number) => {
  if (!ms) return "0 ms";
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
};

export default function ProcessamentoPage() {
  const router = useRouter();
  const [items, setItems] = useState<Processamento[]>([]);
  const [materias, setMaterias] = useState<MateriaPrima[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [data, mats] = await Promise.all([
        processamentoApi.getAll(),
        materiaPrimaApi.getAll(),
      ]);
      setItems(data);
      setMaterias(mats);
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao carregar processamentos",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const getMateriaNome = (codMateria: number) => {
    const mat = materias.find((m) => m.codMateria === codMateria);
    return mat ? mat.descricao : String(codMateria);
  };

  const handleSearch = async (value: string) => {
    setSearchQuery(value);
    const parsed = parseInt(value);
    try {
      const data = await processamentoApi.search(isNaN(parsed) ? undefined : parsed);
      setItems(data);
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao buscar processamentos",
        icon: "error",
      });
    }
  };

  const handleEdit = (id: number) => {
    router.push(`/processamento/editar/${id}`);
  };

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: "Confirmar exclusão",
      text: `Tem certeza que deseja deletar o processamento #${id}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Deletar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await processamentoApi.delete(id);
        setItems(items.filter((item) => item.codProcessamento !== id));
        Swal.fire({
          title: "Sucesso",
          text: "Processamento deletado com sucesso",
          icon: "success",
        });
      } catch {
        Swal.fire({
          title: "Erro",
          text: "Erro ao deletar processamento",
          icon: "error",
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main
          className="flex-1 p-8 flex items-center justify-center"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <p className="text-white text-lg">Carregando processamentos...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main
        className="flex-1 p-8"
        style={{ backgroundColor: "var(--color-primary-black)" }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Cabeçalho */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Processamento</h1>
          </div>

          {/* Input de busca por matéria-prima */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Buscar por código da matéria-prima..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                backgroundColor: "#1a1a1a",
                borderColor: "var(--color-primary-yellow)",
              }}
              className="w-full px-4 py-3 border-2 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
            />
            {searchQuery && (
              <p className="mt-3 text-sm" style={{ color: "var(--color-primary-yellow)" }}>
                Buscando por matéria-prima: <span className="font-semibold">{searchQuery}</span>
              </p>
            )}
          </div>

          {/* Tabela responsiva */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr
                  style={{ borderBottomColor: "var(--color-primary-yellow)" }}
                  className="border-b-2"
                >
                  <th className="px-4 py-3 text-left text-white font-semibold">#</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Matéria Prima</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Entrada</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Saída</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Peso (kg)</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Tempo Total</th>
                  <th className="px-4 py-3 text-center text-white font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                      Nenhum processamento encontrado.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr
                      key={item.codProcessamento}
                      style={{ borderBottomColor: "var(--color-primary-yellow)" }}
                      className="border-b border-opacity-20 hover:bg-yellow-900/10 transition-colors"
                    >
                      <td className="px-4 py-3 text-white font-mono text-sm">
                        {item.codProcessamento}
                      </td>
                      <td className="px-4 py-3 text-white">
                        {getMateriaNome(item.codMateria)}
                      </td>
                      <td className="px-4 py-3 text-white text-sm">
                        {formatDate(item.dataEntrada)}
                      </td>
                      <td className="px-4 py-3 text-white text-sm">
                        {formatDate(item.dataSaida)}
                      </td>
                      <td className="px-4 py-3 text-white">{item.peso}</td>
                      <td className="px-4 py-3 text-white text-sm">
                        {formatMs(item.tempoTotalProcessamento)}
                      </td>
                      <td className="px-4 py-3 text-center flex gap-3 justify-center">
                        <button
                          onClick={() => handleEdit(item.codProcessamento!)}
                          style={{
                            borderColor: "var(--color-primary-yellow)",
                            color: "var(--color-primary-yellow)",
                          }}
                          className="px-4 py-1 border rounded font-semibold transition-all hover:bg-yellow-900/20 text-xs sm:text-sm cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(item.codProcessamento!)}
                          style={{
                            borderColor: "#ef4444",
                            color: "#ef4444",
                          }}
                          className="px-4 py-1 border rounded font-semibold transition-all hover:bg-red-900/20 text-xs sm:text-sm cursor-pointer"
                        >
                          Deletar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


