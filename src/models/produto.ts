export interface Produto {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
}

export const produtos: Produto[] = [
  { id: 1, nome: "Arroz", preco: 25.90, quantidade: 25 },
  { id: 2, nome: "Feijão", preco: 8.50, quantidade: 12 },
  { id: 3, nome: "Açúcar", preco: 4.80, quantidade: 4 },
  { id: 4, nome: "Óleo", preco: 7.90, quantidade: 2 },
];