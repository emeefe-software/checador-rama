import React from "react";
import { SafeAreaView, View, Text } from "react-native";
import RegistroScreen from "./screens/RegistroScreen";
import "./styles/global.css";
export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center w-screen">
      <RegistroScreen tipo="Entrada" />
    </SafeAreaView>
  );
}
