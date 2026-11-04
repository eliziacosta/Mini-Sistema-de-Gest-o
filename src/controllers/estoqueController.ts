import { produtos, Produto } from "../models/produto";

export function listarProdutos(): Produto[] {
  return produtos;
}

export function verificarStatus(quantidade: number): string {
  if (quantidade <= 5) {
    return "Estoque Baixo";
  }

  return "Em Estoque";
}