
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 16,
    elevation: 4,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2878B8",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 28,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#333333",
    marginBottom: 18,
  },

  botao: {
    height: 50,
    backgroundColor: "#2878B8",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  credenciais: {
    textAlign: "center",
    color: "#888888",
    fontSize: 12,
    marginTop: 20,
    lineHeight: 20,
  },
});
