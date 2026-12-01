
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomRoutes from "./BottomRoutes";
import Login from "../pages/login";

export type RootStackParamList = {
  Login: undefined;
  Principal: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackRoutes() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Login"
          component={Login}
        />

        <Stack.Screen
          name="Principal"
          component={BottomRoutes}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
