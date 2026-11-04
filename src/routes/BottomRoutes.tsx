import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import Produto from "../pages/sistema";
import Saida from "../pages/saida";
import Estoque from "../pages/estoque";

const Tab = createBottomTabNavigator();

export default function BottomRoutes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#2878B8",
        tabBarInactiveTintColor: "#999999",

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#EEEEEE",
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size }) => {
          let iconName:
            | "package-variant"
            | "package-variant-minus"
            | "warehouse";

          if (route.name === "Novo Produto") {
            iconName = "package-variant";
          } else if (route.name === "Saída") {
            iconName = "package-variant-minus";
          } else {
            iconName = "warehouse";
          }

          return (
            <MaterialCommunityIcons
              name={iconName}
              size={size + 3}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Novo Produto"
        component={Produto}
      />

      <Tab.Screen
        name="Saída"
        component={Saida}
      />

      <Tab.Screen
        name="Estoque"
        component={Estoque}
      />

    </Tab.Navigator>
  );
}