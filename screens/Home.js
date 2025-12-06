import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import Testimonials from "../components/Testimonials";
import Counter from "../components/Counter";

const { width } = Dimensions.get("window");

const images = [
  "https://picsum.photos/800/400",
  "https://picsum.photos/801/400",
  "https://picsum.photos/802/400",
];

export default function Home() {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % images.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <ScrollView style={styles.container}>
      {/* Slider */}
      <FlatList
        ref={flatListRef}
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} />
        )}
      />

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.heading}>Welcome to Our App</Text>
        <Text style={styles.paragraph}>
          Explore the amazing features we offer. Smooth animations, beautiful
          designs, and user-friendly interface to make your experience awesome.
        </Text>
      </View>

      {/* Feature Cards */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <Image
              source={{ uri: "https://img.icons8.com/?size=100&id=24756&format=png&color=000000" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Responsive</Text>
            <Text style={styles.cardText}>Works on all devices seamlessly.</Text>
          </View>

          <View style={styles.card}>
            <Image
              source={{ uri: "https://img.icons8.com/color/96/000000/rocket.png" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Fast</Text>
            <Text style={styles.cardText}>Lightning fast performance.</Text>
          </View>

          <View style={styles.card}>
            <Image
              source={{ uri: "https://img.icons8.com/color/96/000000/lock--v1.png" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Secure</Text>
            <Text style={styles.cardText}>Your data is safe with us.</Text>
          </View>
        </View>
      </View>

      {/* Call to Action */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaText}>Get Started Now!</Text>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Explore</Text>
        </TouchableOpacity>
      </View>

      <Testimonials />


      <View style={styles.statsSection}>
        <View style={styles.cardsContainer}>
          <View style={styles.statBox}>
            <Counter title="Projects Completed" count={120} />
          </View>

          <View style={styles.statBox}>
            <Counter title="Happy Clients" count={300} />
          </View>
        </View>

        <View style={styles.cardsContainer}>
          <View style={styles.statBox}>
            <Counter title="Awards Won" count={15} />
          </View>

          <View style={styles.statBox}>
            <Counter title="Cups of Coffee" count={500} />
          </View>
        </View>
      </View>

      

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: {
    width: width,
    height: 200,
    resizeMode: "cover",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
  dot: {
    width: 10,
    height: 10,
    backgroundColor: "#aaa",
    borderRadius: 5,
    margin: 5,
  },
  activeDot: {
    backgroundColor: "#000",
    width: 12,
    height: 12,
  },
  welcomeSection: {
    padding: 20,
    backgroundColor: "#f9f9f9",
    marginVertical: 10,
  },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  paragraph: { fontSize: 16, color: "#555", lineHeight: 22 },
  featuresSection: { padding: 20 },
  sectionTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  cardsContainer: { flexDirection: "row", justifyContent: "space-between" },
  card: {
    width: (width - 60) / 3,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    elevation: 4,
  },
  cardImage: { width: 50, height: 50, marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
  cardText: { fontSize: 14, color: "#666", textAlign: "center", marginTop: 5 },
  ctaSection: {
    padding: 20,
    alignItems: "center",
    marginVertical: 10,
    backgroundColor: "#e0f7fa",
    borderRadius: 10,
  },
  ctaText: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  ctaButton: {
    backgroundColor: "#00796b",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  ctaButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  statsSection: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },

  statBox: {
    width: "48%",          // 50% minus small margin for spacing
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    paddingVertical: 20,
  },
});
