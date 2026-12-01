
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

import { useEstoque } from "../../context/EstoqueContext";

import { style } from "./styles";

export default function Saida() {
  const { produtos, registrarSaida } = useEstoque();

  const [busca, setBusca] = useState("");
  const [produtoId, setProdutoId] = useState<number | null>(null);
  const [quantidade, setQuantidade] = useState("");
  const [motivo, setMotivo] = useState("");
  const [mostrarMotivos, setMostrarMotivos] = useState(false);

  const produtoSelecionado = produtos.find(
    (produto) => produto.id === produtoId
  );

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const motivos = ["Venda", "Avarias", "Uso Interno"];

  function selecionarProduto(id: number, nome: string) {
    setProdutoId(id);
    setBusca(nome);
  }

  function registrar() {
    Alert.alert("Teste", "O botão está funcionando!");

    const quantidadeSaida = Number(quantidade);

    if (!produtoSelecionado) {
      Alert.alert("Atenção", "Selecione um produto.");
      return;
    }

    if (
      !Number.isInteger(quantidadeSaida) ||
      quantidadeSaida <= 0
    ) {
      Alert.alert("Atenção", "Informe uma quantidade válida.");
      return;
    }

    if (!motivo) {
      Alert.alert("Atenção", "Selecione o motivo da retirada.");
      return;
    }

    if (quantidadeSaida > produtoSelecionado.quantidade) {
      Alert.alert(
        "Estoque insuficiente",
        `Disponível: ${produtoSelecionado.quantidade} unidades.`
      );
      return;
    }

    const sucesso = registrarSaida(
      produtoSelecionado.id,
      quantidadeSaida
    );

    if (sucesso) {
      setBusca("");
      setProdutoId(null);
      setQuantidade("");
      setMotivo("");
      setMostrarMotivos(false);

      setTimeout(() => {
        Alert.alert(
          "Sucesso!",
          "Saída registrada com sucesso."
        );
      }, 300);
    } else {
      Alert.alert(
        "Erro",
        "Não foi possível registrar a saída."
      );
    }
  }

  return (
    <ScrollView style={style.container}>
      <View style={style.content}>
        <View style={style.header}>
          <View style={style.headerIcon}>
            <MaterialIcons
              name="logout"
              size={45}
              color="#2878B8"
            />
          </View>

          <Text style={style.title}>
            Saída de Produto
          </Text>

          <Text style={style.subtitle}>
            Registre a retirada de produtos do estoque
          </Text>
        </View>

        <View style={style.form}>
          <View style={style.inputContainer}>
            <MaterialIcons
              name="inventory-2"
              size={25}
              color="#888"
            />

            <View style={style.inputArea}>
              <Text style={style.label}>
                Nome do Produto
              </Text>

              <TextInput
                style={style.input}
                placeholder="Digite o nome do produto"
                placeholderTextColor="#999"
                value={busca}
                onChangeText={(texto) => {
                  setBusca(texto);
                  setProdutoId(null);
                }}
              />
            </View>
          </View>

          {busca.length > 0 && produtoId === null && (
            <View style={style.options}>
              {produtosFiltrados.length > 0 ? (
                produtosFiltrados.map((produto) => (
                  <TouchableOpacity
                    key={produto.id}
                    style={style.option}
                    onPress={() =>
                      selecionarProduto(produto.id, produto.nome)
                    }
                  >
                    <Text>
                      {produto.nome} — {produto.quantidade} unidades
                    </Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={style.option}>
                  Nenhum produto encontrado.
                </Text>
              )}
            </View>
          )}

          {produtoSelecionado && (
            <Text style={style.placeholder}>
              Disponível em estoque: {produtoSelecionado.quantidade} unidades
            </Text>
          )}

          <View style={style.inputContainer}>
            <MaterialIcons
              name="numbers"
              size={25}
              color="#888"
            />

            <View style={style.inputArea}>
              <Text style={style.label}>
                Quantidade de Saída
              </Text>

              <TextInput
                style={style.input}
                placeholder="Informe a quantidade"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={quantidade}
                onChangeText={setQuantidade}
              />
            </View>
          </View>

          <View style={style.reasonContainer}>
            <View style={style.reasonHeader}>
              <MaterialIcons
                name="description"
                size={25}
                color="#888"
              />

              <Text style={style.label}>
                Motivo da Retirada
              </Text>
            </View>

            <TouchableOpacity
              style={style.dropdown}
              onPress={() => setMostrarMotivos(!mostrarMotivos)}
            >
              <Text style={style.placeholder}>
                {motivo || "Selecione o motivo"}
              </Text>

              <MaterialIcons
                name="keyboard-arrow-down"
                size={26}
                color="#666"
              />
            </TouchableOpacity>

            {mostrarMotivos && (
              <View style={style.options}>
                {motivos.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={style.option}
                    onPress={() => {
                      setMotivo(item);
                      setMostrarMotivos(false);
                    }}
                  >
                    <Text>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <TouchableOpacity
            style={style.button}
            activeOpacity={0.8}
            onPress={registrar}
          >
            <MaterialIcons
              name="logout"
              size={21}
              color="#FFFFFF"
            />

            <Text style={style.buttonText}>
              REGISTRAR SAÍDA
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
