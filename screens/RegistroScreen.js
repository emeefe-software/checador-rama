import React, { useState, useRef } from "react";
import {
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import PinInput from "../components/PinInput";
export default function RegistroScreen({ tipo = "Entrada" }) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);

  const handleChange = (text, index) => {
    if (/^\d$/.test(text)) {
      const newPin = [...pin]; 
      newPin[index] = text;
      setPin(newPin);
      if (index < 3) inputRefs.current[index + 1].focus();
    } else if (text === "") {
      const newPin = [...pin];
      newPin[index] = "";
      setPin(newPin);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && pin[index] === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async () => {
    if (pin.every((digit) => digit !== "")) {
      const pinFinal = pin.join("");
      setLoading(true);
      try {
        const url = "https://apichecador.redesdevalor.com/createRegister";

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ pin: pinFinal }),
        });

        const data = await response.json();

        if ((await response).ok) {
          Alert.alert(data.message, data.entrada || data.salida || "");
        } else {
          Alert.alert(
            "Error",
            data.error || data.message || "Error desconocido"
          );
        }
      } catch (error) {
        Alert.alert("Error", "No se pudo conectar con el servidor");
        console.error(error);
      } finally {
        setLoading(false);
        setPin(["", "", "", ""]);
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus();
        }
      }
    } else {
      Alert.alert("Error", "Por favor ingresa los 4 dígitos del PIN");
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white items-center justify-center"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text className="text-2xl font-bold mb-2">Registro de {tipo}</Text>
      <Text className="text-base text-gray-500 mb-8">
        Ingresa tu PIN de 4 dígitos
      </Text>

      <PinInput
        pin={pin}
        inputRefs={inputRefs}
        handleChange={handleChange}
        handleKeyPress={handleKeyPress}
      />

      <TouchableOpacity
        className="bg-blue-600 py-3 px-10 rounded-xl mt-8"
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text className="text-white text-lg font-semibold">Confirmar</Text>
        )}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
