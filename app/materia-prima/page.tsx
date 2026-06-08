"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { materiaPrimaApi, categoriasApi } from "@/app/services/materiaPrimaApi";
import type { MateriaPrima, Categoria } from "@/app/services/materiaPrimaApi";

export default function MateriaPrima() {
  const router = useRouter();
  const [items, setItems] = useState<MateriaPrima[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [data, cats] = await Promise.all([
        materiaPrimaApi.getAll(),
        categoriasApi.getAll(),
      ]);
      setItems(data);
      setCategorias(cats);
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao carregar matérias-primas",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value: string) => {
    setSearchQuery(value);
    try {
      const data = await materiaPrimaApi.search(value);
      setItems(data);
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao buscar matérias-primas",
        icon: "error",
      });
    }
  };

  const getCategoriaName = (codCategoria: number) => {
    const cat = categorias.find((c) => c.codCategoria === codCategoria);
    return cat ? cat.descricao : String(codCategoria);
  };

  const handleEdit = (id: number) => {
    router.push(`/materia-prima/editar/${id}`);
  };

  const handleDelete = async (id: number, descricao: string) => {
    const result = await Swal.fire({
      title: "Confirmar exclusão",
      text: `Tem certeza que deseja deletar "${descricao}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Deletar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await materiaPrimaApi.delete(id!);
        setItems(items.filter((item) => item.codMateria !== id));
        Swal.fire({
          title: "Sucesso",
          text: "Matéria-prima deletada com sucesso",
          icon: "success",
        });
      } catch {
        Swal.fire({
          title: "Erro",
          text: "Erro ao deletar matéria-prima",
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
          <p className="text-white text-lg">Carregando matérias-primas...</p>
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
          {/* Cabeçalho com título e botão */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Matéria Prima</h1>
            <button
              onClick={() => router.push("/materia-prima/novo")}
              style={{
                borderColor: "var(--color-primary-yellow)",
                backgroundColor: "var(--color-primary-yellow)",
              }}
              className="px-8 py-2 border-2 rounded font-semibold transition-all text-white hover:bg-yellow-700 cursor-pointer text-sm sm:text-base"
            >
              + Nova Matéria Prima
            </button>
          </div>

          {/* Input de busca */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Buscar por descrição..."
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
                Buscando por: <span className="font-semibold">{searchQuery}</span>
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
                  <th className="px-4 py-3 text-left text-white font-semibold">Descrição</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Código de Barras</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Categoria</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Est. Mín.</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Est. Máx.</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Fator CO₂</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Emissão CO₂</th>
                  <th className="px-4 py-3 text-center text-white font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-400">
                      Nenhuma matéria-prima encontrada.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr
                      key={item.codMateria}
                      style={{ borderBottomColor: "var(--color-primary-yellow)" }}
                      className="border-b border-opacity-20 hover:bg-yellow-900/10 transition-colors"
                    >
                      <td className="px-4 py-3 text-white">{item.descricao}</td>
                      <td className="px-4 py-3 text-white font-mono text-sm">{item.codigoBarras}</td>
                      <td className="px-4 py-3 text-white">{getCategoriaName(item.codCategoria)}</td>
                      <td className="px-4 py-3 text-white">{item.estoqueMin}</td>
                      <td className="px-4 py-3 text-white">{item.estoqueMax}</td>
                      <td className="px-4 py-3 text-white">{item.fatorCo2}</td>
                      <td className="px-4 py-3 text-white">{item.emissaoCo2}</td>
                      <td className="px-4 py-3 text-center flex gap-3 justify-center">
                        <button
                          onClick={() => handleEdit(item.codMateria!)}
                          style={{
                            borderColor: "var(--color-primary-yellow)",
                            color: "var(--color-primary-yellow)",
                          }}
                          className="px-4 py-1 border rounded font-semibold transition-all hover:bg-yellow-900/20 text-xs sm:text-sm cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(item.codMateria!, item.descricao)}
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


