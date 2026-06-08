export interface Processamento {
  codProcessamento?: number;
  dataEntrada: string;
  dataSaida: string;
  codMateria: number;
  peso: number;
  tempoLeitura: number;
  tempoPesagem: number;
  tempoClassificacao: number;
  tempoRedirecionamento: number;
  tempoTotalProcessamento: number;
  registroFotografico: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7240';

export const processamentoApi = {
  async getAll(): Promise<Processamento[]> {
    const response = await fetch(`${API_URL}/api/processamento/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (!response.ok) throw new Error('Erro ao buscar processamentos');
    return response.json();
  },

  async search(codMateria?: number): Promise<Processamento[]> {
    const response = await fetch(`${API_URL}/api/processamento/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(codMateria ? { codMateria } : {}),
    });
    if (!response.ok) throw new Error('Erro ao buscar processamentos');
    return response.json();
  },

  async getById(id: number): Promise<Processamento> {
    const response = await fetch(`${API_URL}/api/processamento/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar processamento');
    return response.json();
  },

  async update(id: number, item: Omit<Processamento, 'codProcessamento'>): Promise<Processamento> {
    const response = await fetch(`${API_URL}/api/processamento/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, codProcessamento: id }),
    });
    if (!response.ok) throw new Error('Erro ao atualizar processamento');
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/processamento/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erro ao deletar processamento');
  },
};
