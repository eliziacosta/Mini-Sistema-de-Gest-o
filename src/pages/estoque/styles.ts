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
    marginBottom: 25,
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
    fontSize: 24,
    fontWeight: "bold",
    color: "#2878B8",
  },

  subtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 8,
  },

  summary: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 30,
    elevation: 3,
  },

  summaryItem: {
    alignItems: "center",
    flex: 1,
  },

  summaryNumber: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#333",
    marginTop: 8,
  },

  summaryLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },

  divider: {
    width: 1,
    height: 65,
    backgroundColor: "#E5E5E5",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },

  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },

  productIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#E5F1FA",
    alignItems: "center",
    justifyContent: "center",
  },

  productInfo: {
    flex: 1,
    marginLeft: 13,
  },

  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },

  quantity: {
    fontSize: 12,
    color: "#888",
    marginTop: 5,
    marginBottom: 8,
  },

  status: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  normalStatus: {
    backgroundColor: "#E2F5E9",
  },

  lowStatus: {
    backgroundColor: "#FFF0D8",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "bold",
  },

  normalStatusText: {
    color: "#26834A",
  },

  lowStatusText: {
    color: "#C27A16",
  },
});