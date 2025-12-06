import React from "react";
import { View, StyleSheet } from "react-native";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <View style={styles.container}>
      <ContactForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
