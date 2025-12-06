import { View, ScrollView, StyleSheet } from "react-native";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, navigation }) {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} />

      <ScrollView style={styles.content}>
        {children}   {/* Slider + content go here */}
      </ScrollView>

      <Footer />  {/* Fixed at bottom */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 }, // important: allow scroll in content only
});
