"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";
import { materiaPrimaApi, categoriasApi } from "@/app/services/materiaPrimaApi";
import type { Categoria } from "@/app/services/materiaPrimaApi";

interface FormData {
  descricao: string;
  codigoBarras: string;
  codCategoria: string;
  estoqueMin: string;
  estoqueMax: string;
  descarte: string;
  fatorCo2: string;
  emissaoCo2: string;
}

export default function EditarMateriaPrima() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [formData, setFormData] = useState<FormData>({
    descricao: "",
    codigoBarras: "",
    codCategoria: "",
    estoqueMin: "",
    estoqueMax: "",
    descarte: "",
    fatorCo2: "",
    emissaoCo2: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [item, cats] = await Promise.all([
        materiaPrimaApi.getById(parseInt(id)),
        categoriasApi.getAll(),
      ]);
      setCategorias(cats);
      setFormData({
        descricao: item.descricao,
        codigoBarras: item.codigoBarras,
        codCategoria: String(item.codCategoria),
        estoqueMin: String(item.estoqueMin),
        estoqueMax: String(item.estoqueMax),
        descarte: item.descarte,
        fatorCo2: String(item.fatorCo2),
        emissaoCo2: String(item.emissaoCo2),
      });
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao carregar matéria-prima",
        icon: "error",
      }).then(() => {
        router.push("/materia-prima");
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.descricao || !formData.codCategoria) {
      Swal.fire({
        title: "Validação",
        text: "Por favor, preencha todos os campos obrigatórios",
        icon: "warning",
      });
      return;
    }

    try {
      setSaving(true);
      await materiaPrimaApi.update(parseInt(id), {
        descricao: formData.descricao,
        codigoBarras: formData.codigoBarras,
        codCategoria: Number(formData.codCategoria),
        estoqueMin: Number(formData.estoqueMin) || 0,
        estoqueMax: Number(formData.estoqueMax) || 0,
        descarte: formData.descarte,
        fatorCo2: parseFloat(formData.fatorCo2) || 0,
        emissaoCo2: parseFloat(formData.emissaoCo2) || 0,
      });
      Swal.fire({
        title: "Sucesso",
        text: "Matéria-prima atualizada com sucesso",
        icon: "success",
      }).then(() => {
        router.push("/materia-prima");
      });
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao atualizar matéria-prima",
        icon: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetar = () => {
    loadData();
  };

  const inputStyle = {
    borderColor: "white",
    backgroundColor: "transparent",
    color: "white",
  };

  const optionStyle = {
    backgroundColor: "var(--color-primary-black)",
    color: "white",
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main
          className="flex-1 p-8 flex items-center justify-center"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <p className="text-white text-lg">Carregando matéria-prima...</p>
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
        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Linha 1: Descrição, Código de Barras, Categoria */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="descricao" className="text-white font-semibold">
                  Descrição <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="descricao"
                  name="descricao"
                  value={formData.descricao}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="Digite a descrição..."
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="codigoBarras" className="text-white font-semibold">
                  Código de Barras
                </label>
                <input
                  type="text"
                  id="codigoBarras"
                  name="codigoBarras"
                  value={formData.codigoBarras}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="Escaneie o código..."
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="codCategoria" className="text-white font-semibold">
                  Categoria <span className="text-red-400">*</span>
                </label>
                <select
                  id="codCategoria"
                  name="codCategoria"
                  value={formData.codCategoria}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                >
                  <option value="" style={optionStyle}>Selecione...</option>
                  {categorias.map((cat) => (
                    <option
                      key={cat.codCategoria}
                      value={cat.codCategoria}
                      style={optionStyle}
                    >
                      {cat.descricao}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Linha 2: Estoque Mín, Estoque Máx, Descarte */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="estoqueMin" className="text-white font-semibold">
                  Estoque Mínimo
                </label>
                <input
                  type="number"
                  id="estoqueMin"
                  name="estoqueMin"
                  value={formData.estoqueMin}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="estoqueMax" className="text-white font-semibold">
                  Estoque Máximo
                </label>
                <input
                  type="number"
                  id="estoqueMax"
                  name="estoqueMax"
                  value={formData.estoqueMax}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="descarte" className="text-white font-semibold">
                  Descarte
                </label>
                <input
                  type="text"
                  id="descarte"
                  name="descarte"
                  value={formData.descarte}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="Tipo de descarte..."
                />
              </div>
            </div>

            {/* Linha 3: Fator CO₂, Emissão CO₂ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="fatorCo2" className="text-white font-semibold">
                  Fator CO₂
                </label>
                <input
                  type="number"
                  id="fatorCo2"
                  name="fatorCo2"
                  value={formData.fatorCo2}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0.000000"
                  step="0.000001"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="emissaoCo2" className="text-white font-semibold">
                  Emissão CO₂
                </label>
                <input
                  type="number"
                  id="emissaoCo2"
                  name="emissaoCo2"
                  value={formData.emissaoCo2}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0.000000"
                  step="0.000001"
                />
              </div>
            </div>

            {/* Botões */}
            <div className="flex gap-6 justify-between mt-12 flex-col-reverse sm:flex-row">
              <button
                type="button"
                onClick={() => router.push("/materia-prima")}
                disabled={saving}
                style={{
                  borderColor: "var(--color-primary-yellow)",
                  opacity: saving ? 0.5 : 1,
                }}
                className="px-8 sm:px-12 py-2 border-2 rounded font-semibold transition-all text-white hover:bg-yellow-900/20 text-sm sm:text-base cursor-pointer disabled:cursor-not-allowed"
              >
                Voltar
              </button>
              <div className="flex gap-6 flex-col-reverse sm:flex-row">
                <button
                  type="button"
                  onClick={handleResetar}
                  disabled={saving}
                  style={{
                    borderColor: "var(--color-primary-yellow)",
                    opacity: saving ? 0.5 : 1,
                  }}
                  className="px-8 sm:px-12 py-2 border-2 rounded font-semibold transition-all text-white hover:bg-yellow-900/20 text-sm sm:text-base cursor-pointer disabled:cursor-not-allowed"
                >
                  Resetar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    borderColor: "var(--color-primary-yellow)",
                    opacity: saving ? 0.5 : 1,
                  }}
                  className="px-8 sm:px-12 py-2 border-2 rounded font-semibold transition-all text-white hover:bg-yellow-900/20 text-sm sm:text-base cursor-pointer disabled:cursor-not-allowed"
                >
                  {saving ? "Salvando..." : "Salvar"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
