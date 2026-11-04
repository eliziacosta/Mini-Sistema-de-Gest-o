import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  content: {
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 35,
  },

  headerIcon: {
    width: 85,
    height: 85,
    backgroundColor: "#E5F1FA",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#2878B8",
  },

  subtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 8,
    textAlign: "center",
  },

  form: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    elevation: 3,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },

  inputArea: {
    flex: 1,
    marginLeft: 12,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444",
    marginBottom: 6,
  },

  input: {
    fontSize: 14,
    color: "#333",
    padding: 0,
  },

  reasonContainer: {
    marginBottom: 25,
  },

  reasonHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },

  dropdown: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  placeholder: {
    color: "#999",
    fontSize: 14,
  },

  options: {
    borderWidth: 1,
    borderColor: "#EAEAEA",
    borderRadius: 10,
    marginTop: 5,
    paddingHorizontal: 15,
    backgroundColor: "#FAFAFA",
  },

  option: {
    fontSize: 14,
    color: "#444",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  button: {
    height: 52,
    backgroundColor: "#2878B8",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});