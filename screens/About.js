import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from "react-native";
import CompactTeamSlider from "../components/CompactTeamSlider";

const { width } = Dimensions.get("window");

const teamMembers = [
  {
    id: "1",
    name: "Alice Smith",
    role: "CEO",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: "2",
    name: "John Doe",
    role: "CTO",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: "3",
    name: "Sarah Lee",
    role: "Designer",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
  },
];

export default function About() {
  return (
    <ScrollView style={styles.container}>
      {/* Heading Section */}
      <View style={styles.headingSection}>
        <Text style={styles.title}>About Us</Text>
        <Text style={styles.subtitle}>
          We are dedicated to providing the best services to our clients with
          passion and innovation.
        </Text>
      </View>

      {/* Mission & Vision */}
      <View style={styles.missionSection}>
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Our Mission</Text>
          <Text style={styles.boxText}>
            To create user-friendly, beautiful, and efficient digital solutions
            that empower businesses and individuals.
          </Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Our Vision</Text>
          <Text style={styles.boxText}>
            To be a leading app development company recognized for creativity,
            quality, and innovation.
          </Text>
        </View>
      </View>

      {/* Team Section */}
      <CompactTeamSlider />

      {/* Values / Stats */}
      <View style={styles.valuesSection}>
        <View style={styles.valueBox}>
          <Text style={styles.valueNumber}>500+</Text>
          <Text style={styles.valueText}>Projects Completed</Text>
        </View>
        <View style={styles.valueBox}>
          <Text style={styles.valueNumber}>300+</Text>
          <Text style={styles.valueText}>Happy Clients</Text>
        </View>
        <View style={styles.valueBox}>
          <Text style={styles.valueNumber}>50+</Text>
          <Text style={styles.valueText}>Awards Won</Text>
        </View>
        <View style={styles.valueBox}>
          <Text style={styles.valueNumber}>5</Text>
          <Text style={styles.valueText}>Years of Experience</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },

  headingSection: {
    padding: 20,
    backgroundColor: "#e0f7fa",
    alignItems: "center",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#555", textAlign: "center" },

  missionSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 20,
  },
  box: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  boxTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  boxText: { fontSize: 14, color: "#555", lineHeight: 20 },

  teamSection: {
    paddingVertical: 20,
    paddingLeft: 20,
  },
  sectionTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  teamCard: {
    width: width * 0.4,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginRight: 15,
    alignItems: "center",
    elevation: 3,
  },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  name: { fontWeight: "bold", fontSize: 16 },
  role: { fontSize: 14, color: "#555" },

  valuesSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 20,
  },
  valueBox: {
    width: "48%",
    backgroundColor: "#00796b",
    paddingVertical: 25,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  valueNumber: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  valueText: { fontSize: 14, color: "#fff", marginTop: 5, textAlign: "center" },
});
