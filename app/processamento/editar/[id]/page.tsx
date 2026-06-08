"use client";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";
import { processamentoApi } from "@/app/services/processamentoApi";
import { materiaPrimaApi } from "@/app/services/materiaPrimaApi";
import type { MateriaPrima } from "@/app/services/materiaPrimaApi";

interface FormData {
  dataEntrada: string;
  dataSaida: string;
  codMateria: string;
  peso: string;
  tempoLeitura: string;
  tempoPesagem: string;
  tempoClassificacao: string;
  tempoRedirecionamento: string;
  tempoTotalProcessamento: string;
  registroFotografico: string;
}

const toInputDateTime = (dateStr: string) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "";
  // Format: YYYY-MM-DDTHH:mm
  return d.toISOString().slice(0, 16);
};

export default function EditarProcessamento() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [materias, setMaterias] = useState<MateriaPrima[]>([]);
  const [formData, setFormData] = useState<FormData>({
    dataEntrada: "",
    dataSaida: "",
    codMateria: "",
    peso: "",
    tempoLeitura: "",
    tempoPesagem: "",
    tempoClassificacao: "",
    tempoRedirecionamento: "",
    tempoTotalProcessamento: "",
    registroFotografico: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [item, mats] = await Promise.all([
        processamentoApi.getById(parseInt(id)),
        materiaPrimaApi.getAll(),
      ]);
      setMaterias(mats);
      setFormData({
        dataEntrada: toInputDateTime(item.dataEntrada),
        dataSaida: toInputDateTime(item.dataSaida),
        codMateria: String(item.codMateria),
        peso: String(item.peso),
        tempoLeitura: String(item.tempoLeitura),
        tempoPesagem: String(item.tempoPesagem),
        tempoClassificacao: String(item.tempoClassificacao),
        tempoRedirecionamento: String(item.tempoRedirecionamento),
        tempoTotalProcessamento: String(item.tempoTotalProcessamento),
        registroFotografico: item.registroFotografico || "",
      });
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao carregar processamento",
        icon: "error",
      }).then(() => {
        router.push("/processamento");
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

    if (!formData.codMateria) {
      Swal.fire({
        title: "Validação",
        text: "Por favor, selecione a matéria-prima",
        icon: "warning",
      });
      return;
    }

    try {
      setSaving(true);
      await processamentoApi.update(parseInt(id), {
        dataEntrada: formData.dataEntrada ? new Date(formData.dataEntrada).toISOString() : "",
        dataSaida: formData.dataSaida ? new Date(formData.dataSaida).toISOString() : "",
        codMateria: Number(formData.codMateria),
        peso: parseFloat(formData.peso) || 0,
        tempoLeitura: parseInt(formData.tempoLeitura) || 0,
        tempoPesagem: parseInt(formData.tempoPesagem) || 0,
        tempoClassificacao: parseInt(formData.tempoClassificacao) || 0,
        tempoRedirecionamento: parseInt(formData.tempoRedirecionamento) || 0,
        tempoTotalProcessamento: parseInt(formData.tempoTotalProcessamento) || 0,
        registroFotografico: formData.registroFotografico,
      });
      Swal.fire({
        title: "Sucesso",
        text: "Processamento atualizado com sucesso",
        icon: "success",
      }).then(() => {
        router.push("/processamento");
      });
    } catch {
      Swal.fire({
        title: "Erro",
        text: "Erro ao atualizar processamento",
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
          <p className="text-white text-lg">Carregando processamento...</p>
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
            {/* Linha 1: Matéria Prima, Data Entrada, Data Saída */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="codMateria" className="text-white font-semibold">
                  Matéria Prima <span className="text-red-400">*</span>
                </label>
                <select
                  id="codMateria"
                  name="codMateria"
                  value={formData.codMateria}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                >
                  <option value="" style={optionStyle}>Selecione...</option>
                  {materias.map((mat) => (
                    <option
                      key={mat.codMateria}
                      value={mat.codMateria}
                      style={optionStyle}
                    >
                      {mat.descricao}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="dataEntrada" className="text-white font-semibold">
                  Data de Entrada
                </label>
                <input
                  type="datetime-local"
                  id="dataEntrada"
                  name="dataEntrada"
                  value={formData.dataEntrada}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="dataSaida" className="text-white font-semibold">
                  Data de Saída
                </label>
                <input
                  type="datetime-local"
                  id="dataSaida"
                  name="dataSaida"
                  value={formData.dataSaida}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                />
              </div>
            </div>

            {/* Linha 2: Peso, Registro Fotográfico */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="peso" className="text-white font-semibold">
                  Peso (kg)
                </label>
                <input
                  type="number"
                  id="peso"
                  name="peso"
                  value={formData.peso}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="registroFotografico" className="text-white font-semibold">
                  Registro Fotográfico
                </label>
                <input
                  type="text"
                  id="registroFotografico"
                  name="registroFotografico"
                  value={formData.registroFotografico}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="Caminho ou URL da imagem..."
                />
              </div>
            </div>

            {/* Linha 3: Tempos (em ms) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="tempoLeitura" className="text-white font-semibold">
                  Tempo de Leitura (ms)
                </label>
                <input
                  type="number"
                  id="tempoLeitura"
                  name="tempoLeitura"
                  value={formData.tempoLeitura}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="tempoPesagem" className="text-white font-semibold">
                  Tempo de Pesagem (ms)
                </label>
                <input
                  type="number"
                  id="tempoPesagem"
                  name="tempoPesagem"
                  value={formData.tempoPesagem}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="tempoClassificacao" className="text-white font-semibold">
                  Tempo de Classificação (ms)
                </label>
                <input
                  type="number"
                  id="tempoClassificacao"
                  name="tempoClassificacao"
                  value={formData.tempoClassificacao}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>

            {/* Linha 4: Mais tempos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="tempoRedirecionamento" className="text-white font-semibold">
                  Tempo de Redirecionamento (ms)
                </label>
                <input
                  type="number"
                  id="tempoRedirecionamento"
                  name="tempoRedirecionamento"
                  value={formData.tempoRedirecionamento}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="tempoTotalProcessamento" className="text-white font-semibold">
                  Tempo Total (ms)
                </label>
                <input
                  type="number"
                  id="tempoTotalProcessamento"
                  name="tempoTotalProcessamento"
                  value={formData.tempoTotalProcessamento}
                  onChange={handleChange}
                  style={inputStyle}
                  className="border-2 rounded px-3 py-2 focus:outline-none focus:ring-2"
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>

            {/* Botões */}
            <div className="flex gap-6 justify-between mt-12 flex-col-reverse sm:flex-row">
              <button
                type="button"
                onClick={() => router.push("/processamento")}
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
