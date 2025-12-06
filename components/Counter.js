import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Counter({ title, count, duration = 2000 }) {
  const [number, setNumber] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = Math.ceil(count / (duration / 50)); // update every 50ms
    const timer = setInterval(() => {
      start += increment;
      if (start >= count) {
        start = count;
        clearInterval(timer);
      }
      setNumber(start);
    }, 50);

    return () => clearInterval(timer);
  }, [count, duration]);

  return (
    <View style={styles.container}>
      <Text style={styles.number}>{number}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 15,
  },
  number: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#00796b",
  },
  title: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
    textAlign: "center",
  },
});
