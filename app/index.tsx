import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientBackground } from '../src/components/GradientBackground';
import { AddWorryModal } from '../src/components/AddWorryModal';
import { useWorries } from '../src/context/WorryContext';

export default function HomeScreen() {
  const router = useRouter();
  const { addWorry } = useWorries();
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddWorry = async (text: string) => {
    await addWorry(text);
    router.push('/bucket/unsorted');
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.brandContainer}>
              <Ionicons name="sparkles" size={28} color="#a855f7" />
              <Text style={styles.brandText}>BrainDump</Text>
            </View>
            <Text style={styles.tagline}>Worry Less, Live More</Text>
          </View>

          <View style={styles.mainContent}>
            <Text style={styles.welcomeText}>
              Clear your mind.{'\n'}One worry at a time.
            </Text>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setModalVisible(true)}
              activeOpacity={0.8}
            >
              <View style={styles.addButtonInner}>
                <Ionicons name="add" size={48} color="#fff" />
              </View>
            </TouchableOpacity>

            <Text style={styles.addButtonLabel}>Add a worry</Text>
          </View>

          <TouchableOpacity
            style={styles.viewButton}
            onPress={() => router.push('/buckets')}
            activeOpacity={0.8}
          >
            <Ionicons name="folder-open-outline" size={24} color="#fff" />
            <Text style={styles.viewButtonText}>View My Worries</Text>
            <Ionicons name="chevron-forward" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <AddWorryModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSubmit={handleAddWorry}
        />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagline: {
    fontSize: 16,
    color: '#a78bfa',
    marginTop: 4,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: 48,
  },
  addButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(124, 58, 237, 0.3)',
    padding: 8,
  },
  addButtonInner: {
    flex: 1,
    borderRadius: 52,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonLabel: {
    fontSize: 18,
    color: '#d1d5db',
    marginTop: 16,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  viewButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
});
