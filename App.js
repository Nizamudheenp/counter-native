// App.js
import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform
} from "react-native";

export default function App() {
  // state for the counter
  const [count, setCount] = useState(0);

  // handlers
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="auto" />
      <View style={styles.container}>
        <Text style={styles.title}>Simple Counter</Text>

        <View style={styles.counterBox}>
          <Text
            accessibilityLabel="counter-value"
            testID="counter-value"
            style={styles.countText}
          >
            {count}
          </Text>
        </View>

        <View style={styles.buttonsRow}>
          <Pressable onPress={decrement} style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>−</Text>
          </Pressable>

          <Pressable onPress={reset} style={({pressed}) => [styles.button, styles.resetButton, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>

          <Pressable onPress={increment} style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>+</Text>
          </Pressable>
        </View>

        <Text style={styles.hint}>
          Tip: use the buttons to change the value. Long-press is supported by Pressable as well.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f7f7fb",
    paddingTop: Platform.OS === "android" ? 24 : 0,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 24,
    fontWeight: "600",
  },
  counterBox: {
    width: 160,
    height: 160,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 24,
  },
  countText: {
    fontSize: 48,
    fontWeight: "700",
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 12,                 // gap works on newer RN versions; if unsupported use margin
    alignItems: "center",
  },
  button: {
    minWidth: 80,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: "#0b84ff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  resetButton: {
    backgroundColor: "#f0f0f0",
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  hint: {
    marginTop: 20,
    color: "#666",
    textAlign: "center",
    maxWidth: 320,
  }
});
