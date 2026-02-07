import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams, useNavigation } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientBackground } from '../../src/components/GradientBackground';
import { useWorries } from '../../src/context/WorryContext';
import { BUCKETS, BucketType } from '../../src/types/worry';

export default function WorryDetailScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { worryId } = useLocalSearchParams<{ worryId: string }>();
  const { worries, updateWorryBucket, updateWorryNotes, deleteWorry } = useWorries();

  const worry = worries.find((w) => w.id === worryId);
  const [notes, setNotes] = useState(worry?.notes || '');
  const [showMoveOptions, setShowMoveOptions] = useState(false);

  useEffect(() => {
    if (worry) {
      setNotes(worry.notes || '');
    }
  }, [worry?.notes]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      router.back();
    } else {
      router.replace('/buckets');
    }
  };

  const handleSaveNotes = async () => {
    if (worry) {
      await updateWorryNotes(worry.id, notes);
      router.replace('/buckets');
    }
  };

  const handleMarkDone = async () => {
    if (worry) {
      await updateWorryBucket(worry.id, 'done');
      router.replace('/buckets?bucket=done');
    }
  };

  const handleMoveTo = async (bucket: BucketType) => {
    if (worry) {
      await updateWorryBucket(worry.id, bucket);
      setShowMoveOptions(false);
      handleBack();
    }
  };

  const handleDelete = async () => {
    if (worry) {
      await deleteWorry(worry.id);
      handleBack();
    }
  };

  if (!worry) {
    return (
      <GradientBackground>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Ionicons name="chevron-back" size={28} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Worry not found</Text>
            <View style={styles.placeholder} />
          </View>
        </SafeAreaView>
      </GradientBackground>
    );
  }

  const bucket = BUCKETS[worry.bucket];
  const isWaitAndSee = worry.bucket === 'wait-and-see';
  const isDone = worry.bucket === 'done';

  // Buckets to move to (exclude current and unsorted)
  const moveOptions = Object.values(BUCKETS).filter(
    (b) => b.id !== worry.bucket && b.id !== 'unsorted' && b.id !== 'done'
  );

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Ionicons name="chevron-back" size={28} color="#fff" />
            </TouchableOpacity>
            <View style={[styles.bucketBadge, { backgroundColor: bucket.color }]}>
              <Ionicons name={bucket.icon as any} size={16} color="#fff" />
              <Text style={styles.bucketBadgeText}>{bucket.name}</Text>
            </View>
            {/* Mark as Done button in header for Do Now */}
            {!isWaitAndSee && !isDone ? (
              <TouchableOpacity onPress={handleMarkDone} style={styles.headerDoneButton}>
                <Ionicons name="checkmark-circle" size={28} color="#22c55e" />
              </TouchableOpacity>
            ) : (
              <View style={styles.placeholder} />
            )}
          </View>

          <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
            <View style={styles.worryCard}>
              <Text style={styles.worryText}>{worry.text}</Text>
              <Text style={styles.dateText}>
                Added {new Date(worry.createdAt).toLocaleDateString()}
              </Text>
            </View>

            {!isDone && (
              <View style={styles.notesSection}>
                <Text style={styles.notesLabel}>Notes</Text>
                <TextInput
                  style={styles.notesInput}
                  placeholder="Add notes here..."
                  placeholderTextColor="#6b7280"
                  value={notes}
                  onChangeText={setNotes}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveNotes}
                  activeOpacity={0.8}
                >
                  <Ionicons name="save-outline" size={20} color="#fff" />
                  <Text style={styles.saveButtonText}>Save Notes</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Move options for Wait & See */}
            {isWaitAndSee && showMoveOptions && (
              <View style={styles.moveOptionsContainer}>
                <Text style={styles.moveLabel}>Move to:</Text>
                {moveOptions.map((b) => (
                  <TouchableOpacity
                    key={b.id}
                    style={[styles.moveOption, { borderColor: b.color }]}
                    onPress={() => handleMoveTo(b.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name={b.icon as any} size={20} color={b.color} />
                    <Text style={[styles.moveOptionText, { color: b.color }]}>{b.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>

          <View style={styles.buttonContainer}>
            {/* Done bucket - only delete */}
            {isDone && (
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}
                activeOpacity={0.8}
              >
                <Ionicons name="trash" size={24} color="#fff" />
                <Text style={styles.buttonText}>Delete Permanently</Text>
              </TouchableOpacity>
            )}

            {/* Wait & See - move or delete */}
            {isWaitAndSee && (
              <>
                <TouchableOpacity
                  style={styles.moveButton}
                  onPress={() => setShowMoveOptions(!showMoveOptions)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="swap-horizontal" size={24} color="#fff" />
                  <Text style={styles.buttonText}>Move to Bucket</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={handleDelete}
                  activeOpacity={0.8}
                >
                  <Ionicons name="trash" size={24} color="#fff" />
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
              </>
            )}

          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoid: {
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 44,
  },
  headerDoneButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bucketBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    gap: 6,
  },
  bucketBadgeText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    gap: 20,
  },
  worryCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    gap: 12,
  },
  worryText: {
    fontSize: 20,
    color: '#fff',
    lineHeight: 28,
  },
  dateText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  notesSection: {
    gap: 8,
  },
  notesLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  notesInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    minHeight: 120,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6b7280',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    marginTop: 12,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  moveOptionsContainer: {
    gap: 10,
  },
  moveLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  moveOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    gap: 10,
  },
  moveOptionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    padding: 24,
    paddingTop: 12,
    gap: 12,
  },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22c55e',
    borderRadius: 16,
    padding: 18,
    gap: 10,
  },
  moveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3b82f6',
    borderRadius: 16,
    padding: 18,
    gap: 10,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    borderRadius: 16,
    padding: 18,
    gap: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});
