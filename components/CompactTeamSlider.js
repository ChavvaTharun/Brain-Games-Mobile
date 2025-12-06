import React from "react";
import { View, Text, ScrollView, Image, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const teamLogos = [
  { id: "1", name: "Alice", logo: "https://randomuser.me/api/portraits/women/1.jpg" },
  { id: "2", name: "John", logo: "https://randomuser.me/api/portraits/men/2.jpg" },
  { id: "3", name: "Sarah", logo: "https://randomuser.me/api/portraits/women/3.jpg" },
  { id: "4", name: "David", logo: "https://randomuser.me/api/portraits/men/4.jpg" },
  { id: "5", name: "Emma", logo: "https://randomuser.me/api/portraits/women/5.jpg" },
];

export default function CompactTeamSlider() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Our Team</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {teamLogos.map((member) => (
          <View key={member.id} style={styles.card}>
            <Image source={{ uri: member.logo }} style={styles.logo} />
            <Text style={styles.name}>{member.name}</Text>
            <Text style={styles.role}>Team Member</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    paddingLeft: 20,
    marginBottom: 15,
  },
  card: {
    width: 100,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginRight: 15,
    alignItems: "center",
    elevation: 3,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
  role: {
    fontSize: 12,
    color: "#555",
    textAlign: "center",
  },
});
