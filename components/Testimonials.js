import React from "react";
import { View, Text, StyleSheet, FlatList, Image, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

// Sample testimonials data
const testimonials = [
  {
    id: "1",
    name: "Alice Smith",
    text: "This app is amazing! Very easy to use and beautiful design.",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: "2",
    name: "John Doe",
    text: "I love the smooth animations and responsive design.",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: "3",
    name: "Sarah Lee",
    text: "Highly recommend this app for anyone looking for quality.",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
  },
];

export default function Testimonials() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What Our Users Say</Text>
      <FlatList
        data={testimonials}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: "#f0f4f8",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 15,
  },
  card: {
    width: width * 0.7,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginRight: 15,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 10,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
});
