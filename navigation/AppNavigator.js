import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Home from "../screens/Home";
import About from "../screens/About";
import Layout from "../components/Layout";
import Contact from "../screens/Contact";

const Drawer = createDrawerNavigator();

function WrapScreen(ScreenComponent) {
  return function Wrapper(props) {
    return (
      <Layout navigation={props.navigation}>
        <ScreenComponent {...props} />
      </Layout>
    );
  };
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false, // We use custom header
        }}
      >
        <Drawer.Screen name="Home" component={WrapScreen(Home)} />
        <Drawer.Screen name="About" component={WrapScreen(About)} />
        <Drawer.Screen name="Contact" component={WrapScreen(Contact)} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
