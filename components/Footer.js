import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>© 2025 My App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: "100%",
    padding: 20,
    backgroundColor: "#333",
    marginTop: "auto",
  },
  text: {
    color: "white",
    textAlign: "center",
  },
});
