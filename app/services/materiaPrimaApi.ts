export interface MateriaPrima {
  codMateria?: number;
  descricao: string;
  codigoBarras: string;
  codCategoria: number;
  estoqueMin: number;
  estoqueMax: number;
  descarte: string;
  fatorCo2: number;
  emissaoCo2: number;
}

export interface Categoria {
  codCategoria: number;
  descricao: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7240';

export const materiaPrimaApi = {
  async getAll(): Promise<MateriaPrima[]> {
    const response = await fetch(`${API_URL}/api/materiaprima/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (!response.ok) throw new Error('Erro ao buscar matérias-primas');
    return response.json();
  },

  async search(descricao: string): Promise<MateriaPrima[]> {
    const response = await fetch(`${API_URL}/api/materiaprima/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(descricao ? { descricao } : {}),
    });
    if (!response.ok) throw new Error('Erro ao buscar matérias-primas');
    return response.json();
  },

  async getById(id: number): Promise<MateriaPrima> {
    const response = await fetch(`${API_URL}/api/materiaprima/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar matéria-prima');
    return response.json();
  },

  async create(item: Omit<MateriaPrima, 'codMateria'>): Promise<MateriaPrima> {
    const response = await fetch(`${API_URL}/api/materiaprima`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    if (!response.ok) throw new Error('Erro ao criar matéria-prima');
    return response.json();
  },

  async update(id: number, item: Omit<MateriaPrima, 'codMateria'>): Promise<MateriaPrima> {
    const response = await fetch(`${API_URL}/api/materiaprima/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, codMateria: id }),
    });
    if (!response.ok) throw new Error('Erro ao atualizar matéria-prima');
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/materiaprima/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erro ao deletar matéria-prima');
  },
};

export const categoriasApi = {
  async getAll(): Promise<Categoria[]> {
    const response = await fetch(`${API_URL}/api/categorias/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (!response.ok) throw new Error('Erro ao buscar categorias');
    return response.json();
  },
};
