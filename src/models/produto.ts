export interface Produto {
  id: number;
  nome: string;
  quantidade: number;
}

export const produtos: Produto[] = [
  {
    id: 1,
    nome: "Arroz",
    quantidade: 25,
  },
  {
    id: 2,
    nome: "Feijão",
    quantidade: 12,
  },
  {
    id: 3,
    nome: "Açúcar",
    quantidade: 4,
  },
  {
    id: 4,
    nome: "Óleo",
    quantidade: 2,
  },
];