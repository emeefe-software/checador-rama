import React from "react";
import { View, TextInput, StyleSheet } from "react-native";

export default function PinInput({ pin, inputRefs, handleChange,handleKeyPress }) {
  return (
    <View style={styles.pinContainer}>
      {pin.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => (inputRefs.current[index] = ref)}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          value={digit}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pinContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 40,
  },
  input: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#f0f0f0",
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    elevation: 2,
  },
});
