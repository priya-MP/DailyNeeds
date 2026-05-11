/**
 * React Native App with navigation
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import Home from './src/screens/home';
import Details from './src/screens/details';
import Favorites from './src/screens/favorites';
import Login from './src/screens/login';
import Carts from './src/screens/cart';

const Stack = createNativeStackNavigator();

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
     <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Details" component={Details} />
        <Stack.Screen name="Favorites" component={Favorites} />
        <Stack.Screen name="Cart" component={Carts} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
