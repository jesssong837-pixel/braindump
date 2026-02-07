import React, { ReactNode } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface GradientBackgroundProps {
  children: ReactNode;
  colors?: [string, string, string];
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  colors = ['#1a1a2e', '#16213e', '#0f3460'],
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient colors={colors} style={styles.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <View style={[styles.blur, styles.blur1]} />
        <View style={[styles.blur, styles.blur2]} />
        <View style={[styles.blur, styles.blur3]} />
        {children}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    position: 'relative',
  },
  blur: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.3,
  },
  blur1: {
    width: width * 0.8,
    height: width * 0.8,
    backgroundColor: '#7c3aed',
    top: -width * 0.2,
    right: -width * 0.2,
  },
  blur2: {
    width: width * 0.6,
    height: width * 0.6,
    backgroundColor: '#a855f7',
    bottom: height * 0.2,
    left: -width * 0.2,
  },
  blur3: {
    width: width * 0.4,
    height: width * 0.4,
    backgroundColor: '#6366f1',
    bottom: -width * 0.1,
    right: width * 0.1,
  },
});
