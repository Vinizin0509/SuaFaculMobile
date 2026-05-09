import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAppFonts } from './use-fonts'; 
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainScreen from './MainScreen'; 
import CourseScreen from './CourseScreen'; 
import ProfileScreen from './ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const { fontsLoaded } = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          
          <Stack.Screen name="MainScreen" component={MainScreen} />
          
          <Stack.Screen name="CourseScreen" component={CourseScreen} />
          
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}