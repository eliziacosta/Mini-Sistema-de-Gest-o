import React from "react";

import {
  View,
  Text,
  ScrollView,
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

import { listarProdutos, verificarStatus } from "../../controllers/estoqueController";

import { style } from "./styles";

export default function Estoque() {
  const listaProdutos = listarProdutos();

  return (
    <ScrollView style={style.container}>
      <View style={style.content}>

        <View style={style.header}>
          <View style={style.headerIcon}>
            <MaterialIcons
              name="store"
              size={45}
              color="#2878B8"
            />
          </View>

          <Text style={style.title}>
            Controle de Estoque
          </Text>

          <Text style={style.subtitle}>
            Acompanhe os produtos disponíveis
          </Text>
        </View>

        {/* Resumo do estoque */}
        <View style={style.summary}>
          <View style={style.summaryItem}>
            <MaterialIcons
              name="inventory"
              size={28}
              color="#2878B8"
            />

            <Text style={style.summaryNumber}>
              {listaProdutos.length}
            </Text>

            <Text style={style.summaryLabel}>
              Produtos
            </Text>
          </View>

          <View style={style.divider} />

          <View style={style.summaryItem}>
            <MaterialIcons
              name="warning"
              size={28}
              color="#E69B25"
            />

            <Text style={style.summaryNumber}>
              {listaProdutos.filter(p => p.quantidade <= 5).length}
            </Text>

            <Text style={style.summaryLabel}>
              Estoque Baixo
            </Text>
          </View>
        </View>

        <Text style={style.sectionTitle}>
          Produtos cadastrados
        </Text>

        {/* Lista de produtos */}
        {listaProdutos.map((produto) => {
          const status = verificarStatus(produto.quantidade);

          const baixo = status === "Estoque Baixo";

          return (
            <View
              key={produto.id}
              style={style.productCard}
            >
              <View style={style.productIcon}>
                <MaterialIcons
                  name="inventory-2"
                  size={28}
                  color="#2878B8"
                />
              </View>

              <View style={style.productInfo}>
                <Text style={style.productName}>
                  {produto.nome}
                </Text>

                <Text style={style.quantity}>
                  Quantidade: {produto.quantidade} unidades
                </Text>

                <View
                  style={[
                    style.status,
                    baixo
                      ? style.lowStatus
                      : style.normalStatus,
                  ]}
                >
                  <Text
                    style={[
                      style.statusText,
                      baixo
                        ? style.lowStatusText
                        : style.normalStatusText,
                    ]}
                  >
                    {status}
                  </Text>
                </View>
              </View>

              <MaterialIcons
                name="chevron-right"
                size={25}
                color="#999"
              />
            </View>
          );
        })}

      </View>
    </ScrollView>
  );
}