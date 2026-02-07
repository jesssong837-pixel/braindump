import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { useRouter, useNavigation, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientBackground } from '../src/components/GradientBackground';
import { AddWorryModal } from '../src/components/AddWorryModal';
import { useWorries } from '../src/context/WorryContext';
import { BUCKETS, BucketType, Worry } from '../src/types/worry';

export default function BucketsScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { bucket } = useLocalSearchParams<{ bucket?: string }>();
  const { worries, addWorry, getWorriesByBucket, clearDoneBucket } = useWorries();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBucket, setSelectedBucket] = useState<BucketType | null>(
    bucket as BucketType | null
  );

  const handleBack = () => {
    router.replace('/');
  };

  const handleBucketPress = (bucketId: BucketType) => {
    if (selectedBucket === bucketId) {
      setSelectedBucket(null); // Deselect if already selected
    } else {
      setSelectedBucket(bucketId);
    }
  };

  const handleAddWorry = async (text: string) => {
    await addWorry(text);
  };

  const handleWorryPress = (worry: Worry) => {
    if (worry.bucket === 'unsorted') {
      router.push(`/triage/${worry.id}`);
    } else if (worry.bucket === 'step-by-step') {
      router.push(`/step-by-step/${worry.id}`);
    } else {
      router.push(`/worry/${worry.id}`);
    }
  };

  const bucketData = Object.values(BUCKETS).map((bucket) => ({
    ...bucket,
    count: getWorriesByBucket(bucket.id).length,
  }));

  // Get worries to display based on selected bucket
  const displayedWorries = selectedBucket
    ? getWorriesByBucket(selectedBucket)
    : worries;

  const renderWorryItem = ({ item }: { item: Worry }) => {
    const bucket = BUCKETS[item.bucket];
    return (
      <TouchableOpacity
        style={[styles.worryItem, { borderLeftColor: bucket.color }]}
        onPress={() => handleWorryPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.worryContent}>
          <Text style={styles.worryText} numberOfLines={2}>
            {item.text}
          </Text>
          <View style={[styles.bucketBadge, { backgroundColor: bucket.color }]}>
            <Ionicons name={bucket.icon as any} size={12} color="#fff" />
            <Text style={styles.bucketBadgeText}>{bucket.name}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#6b7280" />
      </TouchableOpacity>
    );
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>My Worries</Text>
          <View style={styles.placeholder} />
        </View>

        <Text style={styles.subtitle}>
          {worries.length} {worries.length === 1 ? 'worry' : 'worries'} total
        </Text>

        {/* Bucket filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bucketScroll}
          contentContainerStyle={styles.bucketScrollContent}
        >
          <TouchableOpacity
            style={[
              styles.bucketChip,
              { borderColor: '#a855f7' },
              selectedBucket === null && { backgroundColor: '#a855f7' },
            ]}
            onPress={() => setSelectedBucket(null)}
            activeOpacity={0.7}
          >
            <Ionicons
              name="apps"
              size={16}
              color={selectedBucket === null ? '#fff' : '#a855f7'}
            />
            <Text
              style={[
                styles.bucketChipText,
                { color: selectedBucket === null ? '#fff' : '#a855f7' },
              ]}
            >
              All
            </Text>
            <View
              style={[
                styles.countBadge,
                {
                  backgroundColor: selectedBucket === null
                    ? 'rgba(255,255,255,0.3)'
                    : '#a855f7',
                },
              ]}
            >
              <Text style={styles.countText}>{worries.length}</Text>
            </View>
          </TouchableOpacity>
          {bucketData.map((bucket) => (
            <TouchableOpacity
              key={bucket.id}
              style={[
                styles.bucketChip,
                { borderColor: bucket.color },
                selectedBucket === bucket.id && { backgroundColor: bucket.color },
              ]}
              onPress={() => handleBucketPress(bucket.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={bucket.icon as any}
                size={16}
                color={selectedBucket === bucket.id ? '#fff' : bucket.color}
              />
              <Text
                style={[
                  styles.bucketChipText,
                  { color: selectedBucket === bucket.id ? '#fff' : bucket.color },
                ]}
              >
                {bucket.name}
              </Text>
              <View
                style={[
                  styles.countBadge,
                  {
                    backgroundColor: selectedBucket === bucket.id
                      ? 'rgba(255,255,255,0.3)'
                      : bucket.color,
                  },
                ]}
              >
                <Text style={styles.countText}>{bucket.count}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Clear All button for Done bucket */}
        {selectedBucket === 'done' && displayedWorries.length > 0 && (
          <TouchableOpacity
            style={styles.clearAllButton}
            onPress={clearDoneBucket}
            activeOpacity={0.8}
          >
            <Ionicons name="trash-outline" size={18} color="#ef4444" />
            <Text style={styles.clearAllText}>Empty Cleared List</Text>
          </TouchableOpacity>
        )}

        {/* Worries list */}
        <FlatList
          data={displayedWorries}
          keyExtractor={(item) => item.id}
          renderItem={renderWorryItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="leaf-outline" size={48} color="#6b7280" />
              <Text style={styles.emptyText}>
                {selectedBucket === 'done'
                  ? 'No cleared worries'
                  : selectedBucket
                    ? 'No worries in this bucket'
                    : 'Peaceful mind'}
              </Text>
            </View>
          }
        />

        <TouchableOpacity
          style={styles.fab}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={32} color="#fff" />
        </TouchableOpacity>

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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 44,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  bucketScroll: {
    maxHeight: 50,
    marginBottom: 16,
  },
  bucketScrollContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  bucketChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2,
    gap: 6,
  },
  bucketChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  countBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  worryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderLeftWidth: 4,
  },
  worryContent: {
    flex: 1,
    gap: 8,
  },
  worryText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 22,
  },
  bucketBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    gap: 4,
  },
  bucketBadgeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ef4444',
    gap: 8,
  },
  clearAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ef4444',
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
