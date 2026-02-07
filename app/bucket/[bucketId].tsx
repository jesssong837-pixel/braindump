import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWorries } from '../../src/context/WorryContext';
import { BUCKETS, BucketType, Worry } from '../../src/types/worry';

export default function BucketDetailScreen() {
  const { bucketId } = useLocalSearchParams<{ bucketId: string }>();
  const router = useRouter();
  const navigation = useNavigation();
  const { getWorriesByBucket, deleteWorry, updateWorryBucket } = useWorries();

  const handleBack = () => {
    if (navigation.canGoBack()) {
      router.back();
    } else {
      router.replace('/buckets');
    }
  };

  const bucket = BUCKETS[bucketId as BucketType];
  const worries = getWorriesByBucket(bucketId as BucketType);

  if (!bucket) {
    return (
      <View style={[styles.container, { backgroundColor: '#1a1a2e' }]}>
        <SafeAreaView>
          <Text style={styles.errorText}>Bucket not found</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Go back</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>
    );
  }

  const handleWorryPress = (worry: Worry) => {
    if (bucketId === 'unsorted') {
      router.push(`/triage/${worry.id}`);
    } else if (bucketId === 'step-by-step') {
      router.push(`/step-by-step/${worry.id}`);
    }
  };

  const handleDeleteWorry = (worryId: string) => {
    Alert.alert(
      'Delete Worry',
      'Are you sure you want to delete this worry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteWorry(worryId),
        },
      ]
    );
  };

  const handleMoveToUnsorted = (worryId: string) => {
    updateWorryBucket(worryId, 'unsorted');
    router.push(`/triage/${worryId}`);
  };

  const renderWorryItem = ({ item }: { item: Worry }) => {
    const completedSteps = item.microSteps?.filter((s) => s.completed).length || 0;
    const totalSteps = item.microSteps?.length || 0;

    return (
      <TouchableOpacity
        style={styles.worryCard}
        onPress={() => handleWorryPress(item)}
        activeOpacity={0.8}
      >
        <View style={styles.worryContent}>
          <Text style={styles.worryText} numberOfLines={2}>
            {item.text}
          </Text>
          {bucketId === 'step-by-step' && totalSteps > 0 && (
            <View style={styles.stepsInfo}>
              <Ionicons name="checkbox-outline" size={14} color="rgba(255,255,255,0.6)" />
              <Text style={styles.stepsText}>
                {completedSteps}/{totalSteps} steps
              </Text>
            </View>
          )}
        </View>

        <View style={styles.worryActions}>
          {bucketId !== 'unsorted' && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleMoveToUnsorted(item.id)}
            >
              <Ionicons name="repeat" size={20} color="rgba(255,255,255,0.6)" />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDeleteWorry(item.id)}
          >
            <Ionicons name="trash-outline" size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient colors={bucket.gradientColors.concat(bucket.gradientColors[1]) as [string, string, string]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Ionicons name={bucket.icon as any} size={24} color="#fff" />
            <Text style={styles.headerTitle}>{bucket.name}</Text>
          </View>
          <View style={styles.placeholder} />
        </View>

        <Text style={styles.subtitle}>{bucket.description}</Text>

        {worries.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={64} color="rgba(255,255,255,0.3)" />
            <Text style={styles.emptyText}>No worries here yet!</Text>
            <Text style={styles.emptySubtext}>That's a good thing.</Text>
          </View>
        ) : (
          <FlatList
            data={worries}
            keyExtractor={(item) => item.id}
            renderItem={renderWorryItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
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
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  placeholder: {
    width: 44,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  worryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  worryContent: {
    flex: 1,
  },
  worryText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    lineHeight: 22,
  },
  stepsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  stepsText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  worryActions: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 12,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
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
