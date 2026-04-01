import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: "#fff" },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12 },
  button: { backgroundColor: "#1769aa", padding: 12, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600" },
  card: { borderWidth: 1, borderColor: "#eee", borderRadius: 10, padding: 12, gap: 8 },
  title: { fontSize: 20, fontWeight: "700" },
  error: { color: "#c62828" },
  success: { color: "#2e7d32" }
});
