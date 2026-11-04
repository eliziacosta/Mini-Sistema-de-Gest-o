import React from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

import { style } from "./styles";

export default function Saida() {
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

          {/* Nome do produto */}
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
              />
            </View>
          </View>

          {/* Quantidade */}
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
              />
            </View>
          </View>

          {/* Motivo da retirada */}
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

            <View style={style.dropdown}>
              <Text style={style.placeholder}>
                Selecione o motivo
              </Text>

              <MaterialIcons
                name="keyboard-arrow-down"
                size={26}
                color="#666"
              />
            </View>

            <View style={style.options}>
              <Text style={style.option}>
                Venda
              </Text>

              <Text style={style.option}>
                Avarias
              </Text>

              <Text style={style.option}>
                Uso Interno
              </Text>
            </View>
          </View>

          {/* Botão ilustrativo */}
          <View style={style.button}>
            <MaterialIcons
              name="logout"
              size={21}
              color="#FFFFFF"
            />

            <Text style={style.buttonText}>
              REGISTRAR SAÍDA
            </Text>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}