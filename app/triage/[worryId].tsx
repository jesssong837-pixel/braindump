import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GradientBackground } from '../../src/components/GradientBackground';
import { useWorries } from '../../src/context/WorryContext';
import { BUCKETS, BucketType } from '../../src/types/worry';

export default function TriageScreen() {
  const { worryId } = useLocalSearchParams<{ worryId: string }>();
  const router = useRouter();
  const navigation = useNavigation();
  const { getWorryById, updateWorryBucket, getWorriesByBucket } = useWorries();

  const handleBack = () => {
    if (navigation.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const worry = getWorryById(worryId!);

  if (!worry) {
    return (
      <GradientBackground>
        <SafeAreaView style={styles.container}>
          <Text style={styles.errorText}>Worry not found</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Go back</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </GradientBackground>
    );
  }

  const handleCategorize = async (bucket: BucketType) => {
    await updateWorryBucket(worry.id, bucket);

    if (bucket === 'step-by-step') {
      router.replace(`/step-by-step/${worry.id}`);
    } else {
      const unsortedWorries = getWorriesByBucket('unsorted');
      const remainingUnsorted = unsortedWorries.filter((w) => w.id !== worry.id);

      if (remainingUnsorted.length > 0) {
        router.replace(`/triage/${remainingUnsorted[0].id}`);
      } else {
        router.replace('/buckets');
      }
    }
  };

  const categoryButtons = [
    { bucket: 'do-now' as BucketType, info: BUCKETS['do-now'] },
    { bucket: 'step-by-step' as BucketType, info: BUCKETS['step-by-step'] },
    { bucket: 'wait-and-see' as BucketType, info: BUCKETS['wait-and-see'] },
  ];

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sort Your Worry</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.content}>
          <View style={styles.worryCard}>
            <Ionicons name="cloudy" size={32} color="#a78bfa" style={styles.worryIcon} />
            <Text style={styles.worryText}>{worry.text}</Text>
          </View>

          <Text style={styles.instruction}>
            Take a breath and choose thoughtfully
          </Text>

          <View style={styles.buttonsContainer}>
            {categoryButtons.map(({ bucket, info }) => (
              <TouchableOpacity
                key={bucket}
                style={styles.categoryButton}
                onPress={() => handleCategorize(bucket)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={info.gradientColors}
                  style={styles.categoryGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <View style={styles.categoryIconContainer}>
                    <Ionicons name={info.icon as any} size={24} color="#fff" />
                  </View>
                  <View style={styles.categoryTextContainer}>
                    <Text style={styles.categoryName}>{info.name}</Text>
                    <Text style={styles.categoryDescription}>{info.description}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="rgba(255,255,255,0.7)" />
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.reassurance}>
            There's no wrong choice. You can always change it later.
          </Text>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  worryCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
  },
  worryIcon: {
    marginBottom: 12,
  },
  worryText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#fff',
    lineHeight: 28,
  },
  instruction: {
    fontSize: 16,
    color: '#a78bfa',
    textAlign: 'center',
    marginBottom: 24,
  },
  buttonsContainer: {
    gap: 16,
  },
  categoryButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  categoryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  categoryDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  reassurance: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 32,
  },
  errorText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 100,
  },
  linkText: {
    fontSize: 16,
    color: '#a78bfa',
    textAlign: 'center',
    marginTop: 16,
  },
});
