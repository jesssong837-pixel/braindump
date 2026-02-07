import { useEffect } from 'react';
import { Platform } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { WorryProvider } from '../src/context/WorryContext';

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === 'web') {
      // Prevent scrollbars on web
      const style = document.createElement('style');
      style.textContent = `
        html, body, #root {
          margin: 0;
          padding: 0;
          height: 100%;
          width: 100%;
          overflow: hidden;
          background-color: #1a1a2e;
        }
        * {
          box-sizing: border-box;
        }
      `;
      document.head.appendChild(style);
      return () => {
        document.head.removeChild(style);
      };
    }
  }, []);

  return (
    <WorryProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#1a1a2e' },
          animation: 'slide_from_right',
        }}
      />
    </WorryProvider>
  );
}
