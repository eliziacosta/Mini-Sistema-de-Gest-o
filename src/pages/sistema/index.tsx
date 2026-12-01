
import React, { useState } from "react";

import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

import { style } from "./styles";
import { themas } from "../../global/themes";
import { useEstoque } from "../../context/EstoqueContext";

export default function Produto() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const { cadastrarProduto } = useEstoque();

  function cadastrar() {
    const nomeProduto = nome.trim();
    const valorPreco = Number(preco.replace(",", "."));
    const valorQuantidade = Number(quantidade);

    if (
      !nomeProduto ||
      !preco.trim() ||
      !quantidade.trim()
    ) {
      Alert.alert(
        "Atenção",
        "Preencha todos os campos."
      );
      return;
    }

    if (
      !Number.isFinite(valorPreco) ||
      valorPreco < 0
    ) {
      Alert.alert("Atenção", "Informe um preço válido.");
      return;
    }

    if (
      !Number.isInteger(valorQuantidade) ||
      valorQuantidade < 0
    ) {
      Alert.alert(
        "Atenção",
        "Informe uma quantidade inteira válida."
      );
      return;
    }

    cadastrarProduto({
      nome: nomeProduto,
      preco: valorPreco,
      quantidade: valorQuantidade,
    });

    Alert.alert(
      "Sucesso",
      "Produto cadastrado no estoque!"
    );

    setNome("");
    setPreco("");
    setQuantidade("");
  }

  return (
    <View style={style.container}>
      <View style={style.header}>
        <View style={style.headerIcon}>
          <MaterialIcons
            name="inventory-2"
            size={45}
            color={themas.Colors.primary}
          />

          <View style={style.checkIcon}>
            <MaterialIcons
              name="check"
              size={15}
              color={themas.Colors.primary}
            />
          </View>
        </View>

        <Text style={style.title}>Novo Produto</Text>
      </View>

      <View style={style.form}>
        <View style={style.inputContainer}>
          <MaterialIcons
            name="sell"
            size={26}
            color={themas.Colors.gray}
            style={style.inputIcon}
          />

          <View style={style.inputArea}>
            <Text style={style.label}>Nome</Text>

            <TextInput
              style={style.input}
              placeholder="Nome do Produto"
              placeholderTextColor={themas.Colors.gray}
              value={nome}
              onChangeText={setNome}
            />
          </View>
        </View>

        <View style={[style.inputContainer, style.inputPreco]}>
          <MaterialIcons
            name="attach-money"
            size={29}
            color={themas.Colors.gray}
            style={style.inputIcon}
          />

          <View style={style.inputArea}>
            <Text style={style.labelPreco}>Preço</Text>

            <TextInput
              style={style.input}
              placeholder="R$ 0,00"
              placeholderTextColor={themas.Colors.gray}
              keyboardType="decimal-pad"
              value={preco}
              onChangeText={setPreco}
            />
          </View>
        </View>

        <View style={style.inputContainer}>
          <MaterialIcons
            name="inventory"
            size={27}
            color={themas.Colors.gray}
            style={style.inputIcon}
          />

          <View style={style.inputArea}>
            <Text style={style.label}>
              Quantidade de Entrada
            </Text>

            <TextInput
              style={style.input}
              placeholder="0"
              placeholderTextColor={themas.Colors.gray}
              keyboardType="numeric"
              value={quantidade}
              onChangeText={setQuantidade}
            />
          </View>
        </View>

        <TouchableOpacity
          style={style.button}
          activeOpacity={0.8}
          onPress={cadastrar}
        >
          <Text style={style.textButton}>
            CADASTRAR PRODUTO
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
