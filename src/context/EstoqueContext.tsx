
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  Produto,
  produtos as produtosIniciais,
} from "../models/produto";

interface EstoqueContextData {
  produtos: Produto[];
  cadastrarProduto: (produto: Omit<Produto, "id">) => void;
  registrarSaida: (id: number, quantidade: number) => boolean;
}

interface EstoqueProviderProps {
  children: ReactNode;
}

const EstoqueContext = createContext<EstoqueContextData>(
  {} as EstoqueContextData
);

const CHAVE_ESTOQUE = "@gestao_estoque:produtos";

export function EstoqueProvider({
  children,
}: EstoqueProviderProps) {
  const [produtos, setProdutos] = useState<Produto[]>(produtosIniciais);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const dadosSalvos = await AsyncStorage.getItem(CHAVE_ESTOQUE);

        if (dadosSalvos) {
          const produtosSalvos: Produto[] = JSON.parse(dadosSalvos);
          setProdutos(produtosSalvos);
        }
      } catch (error) {
        console.log("Erro ao carregar produtos:", error);
      } finally {
        setCarregado(true);
      }
    }

    carregarProdutos();
  }, []);

  useEffect(() => {
    async function salvarProdutos() {
      if (!carregado) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          CHAVE_ESTOQUE,
          JSON.stringify(produtos)
        );
      } catch (error) {
        console.log("Erro ao salvar produtos:", error);
      }
    }

    salvarProdutos();
  }, [produtos, carregado]);

  function cadastrarProduto(produto: Omit<Produto, "id">) {
    const novoProduto: Produto = {
      ...produto,
      id: Date.now(),
    };

    setProdutos((estadoAtual) => [
      ...estadoAtual,
      novoProduto,
    ]);
  }

  function registrarSaida(
    id: number,
    quantidade: number
  ): boolean {
    const produto = produtos.find((item) => item.id === id);

    if (
      !produto ||
      quantidade <= 0 ||
      quantidade > produto.quantidade
    ) {
      return false;
    }

    setProdutos((estadoAtual) =>
      estadoAtual.map((item) =>
        item.id === id
          ? {
              ...item,
              quantidade: item.quantidade - quantidade,
            }
          : item
      )
    );

    return true;
  }

  return (
    <EstoqueContext.Provider
      value={{
        produtos,
        cadastrarProduto,
        registrarSaida,
      }}
    >
      {children}
    </EstoqueContext.Provider>
  );
}

export function useEstoque() {
  return useContext(EstoqueContext);
}
