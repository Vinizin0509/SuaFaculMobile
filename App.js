import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAppFonts } from './use-fonts'; 
import MainScreen from './MainScreen'; 

export default function App() {
  const { fontsLoaded } = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}