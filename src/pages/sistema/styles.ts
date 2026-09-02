import { StyleSheet } from "react-native";
import { themas } from "../../global/themes";

export const style = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: themas.Colors.bgScreen,
    paddingHorizontal: 37,
    paddingTop: 70,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 45,
  },

  headerIcon: {
    position: "relative",
    marginRight: 14,
  },

  checkIcon: {
    position: "absolute",
    right: -5,
    bottom: -3,

    width: 23,
    height: 23,

    borderRadius: 20,
    borderWidth: 2,
    borderColor: themas.Colors.primary,

    backgroundColor: themas.Colors.bgScreen,

    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 29,
    fontWeight: "bold",
    color: themas.Colors.black,
  },


  form: {
    width: "100%",
  },

  inputContainer: {
    width: "100%",
    height: 75,

    borderWidth: 1.5,
    borderColor: themas.Colors.primary,

    borderRadius: 8,

    flexDirection: "row",
    alignItems: "center",

    marginBottom: 25,

    backgroundColor: themas.Colors.bgScreen,
  },

  inputPreco: {
    borderColor: themas.Colors.gray,
  },

  inputIcon: {
    marginLeft: 13,
    marginRight: 10,
  },

  inputArea: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
    position: "relative",
  },

  label: {
    position: "absolute",
    top: -9,
    left: 0,

    backgroundColor: themas.Colors.bgScreen,

    paddingHorizontal: 5,

    fontSize: 13,
    color: themas.Colors.primary,
  },

  labelPreco: {
    position: "absolute",
    top: -9,
    left: 0,

    backgroundColor: themas.Colors.bgScreen,

    paddingHorizontal: 5,

    fontSize: 13,
    color: themas.Colors.gray,
  },

  input: {
    width: "100%",
    height: "100%",

    fontSize: 17,
    color: themas.Colors.gray,

    paddingRight: 10,
  },

  /* BOTÃO */

  button: {
    width: "100%",
    height: 52,

    backgroundColor: themas.Colors.primary,

    borderRadius: 5,

    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.25,
    shadowRadius: 4,

    elevation: 5,
  },

  textButton: {
    fontSize: 17,
    fontWeight: "bold",
    color: themas.Colors.secondary,
  },
});