import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>✅ PRIMEIRO APP OK!</Text>
      <TouchableOpacity
        onPress={() => router.push("/perfil")}
        style={styles.button}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>TESTAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e8f4f8",
    padding: 30,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 50,
    color: "#2c3e50",
  },
  button: {
    backgroundColor: "#3498db",
    paddingHorizontal: 50,
    paddingVertical: 20,
    borderRadius: 15,
  },
  buttonText: { color: "white", fontSize: 20, fontWeight: "bold" },
});
