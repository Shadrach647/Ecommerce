import React from 'react';
import { TailwindProvider } from 'nativewind';
import "@/global.css";
import { GluestackUIProvider } from './components/ui/gluestack-ui-provider';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <TailwindProvider>
      <GluestackUIProvider mode="light">
        <View className="flex-1 justify-center items-center bg-background-light dark:bg-background-dark">
          <Text className="text-primary-500 dark:text-primary-100">
            Hello World
          </Text>
        </View>
      </GluestackUIProvider>
    </TailwindProvider>
  );
}


