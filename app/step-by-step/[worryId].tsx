import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useWorries } from '../../src/context/WorryContext';

const QUOTES = [
  "Small steps lead to big changes.",
  "Progress, not perfection.",
  "One step at a time.",
  "Every journey begins with a single step.",
  "You've got this!",
];

export default function StepByStepScreen() {
  const { worryId } = useLocalSearchParams<{ worryId: string }>();
  const router = useRouter();
  const navigation = useNavigation();
  const { getWorryById, addMicroStep, toggleMicroStep, setFocusStep, deleteMicroStep, updateWorryBucket } = useWorries();
  const [newStepText, setNewStepText] = useState('');

  const handleBack = () => {
    if (navigation.canGoBack()) {
      router.back();
    } else {
      router.replace('/buckets');
    }
  };

  const worry = getWorryById(worryId!);

  if (!worry) {
    return (
      <LinearGradient colors={['#451a03', '#78350f', '#92400e']} style={{ flex: 1 }}>
        <SafeAreaView style={styles.container}>
          <Text style={styles.errorText}>Worry not found</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Go back</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  const steps = worry.microSteps || [];
  const completedCount = steps.filter((s) => s.completed).length;
  const progress = steps.length > 0 ? (completedCount / steps.length) * 100 : 0;
  const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  const handleAddStep = async () => {
    if (newStepText.trim()) {
      await addMicroStep(worry.id, newStepText.trim());
      setNewStepText('');
    }
  };

  const handleToggleStep = async (stepId: string) => {
    await toggleMicroStep(worry.id, stepId);
  };

  const handleSetFocus = async (stepId: string) => {
    await setFocusStep(worry.id, stepId);
  };

  const handleDeleteStep = async (stepId: string) => {
    await deleteMicroStep(worry.id, stepId);
  };

  const handleMarkDone = async () => {
    await updateWorryBucket(worry.id, 'done');
    handleBack();
  };

  return (
    <LinearGradient colors={['#451a03', '#78350f', '#92400e']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Ionicons name="chevron-back" size={28} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Step by Step</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.worryHeader}>
              <Ionicons name="list" size={24} color="#fbbf24" />
              <Text style={styles.worryText} numberOfLines={2}>
                {worry.text}
              </Text>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressCount}>
                {completedCount} of {steps.length} steps completed
              </Text>
            </View>

            <View style={styles.stepsContainer}>
              <Text style={styles.sectionTitle}>Micro Steps</Text>

              {steps.map((step, index) => (
                <View key={step.id} style={styles.stepCard}>
                  <TouchableOpacity
                    style={[styles.checkbox, step.completed && styles.checkboxChecked]}
                    onPress={() => handleToggleStep(step.id)}
                  >
                    {step.completed && <Ionicons name="checkmark" size={18} color="#fff" />}
                  </TouchableOpacity>

                  <View style={styles.stepContent}>
                    <Text style={[styles.stepText, step.completed && styles.stepTextCompleted]}>
                      {step.text}
                    </Text>
                    {step.isFocus && !step.completed && (
                      <View style={styles.focusBadge}>
                        <Ionicons name="star" size={12} color="#fbbf24" />
                        <Text style={styles.focusText}>Current Focus</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.stepActions}>
                    {!step.completed && !step.isFocus && (
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleSetFocus(step.id)}
                      >
                        <Ionicons name="star-outline" size={20} color="#fbbf24" />
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleDeleteStep(step.id)}
                    >
                      <Ionicons name="trash-outline" size={20} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              <View style={styles.addStepContainer}>
                <TextInput
                  style={styles.addStepInput}
                  placeholder="Add a new step..."
                  placeholderTextColor="#9ca3af"
                  value={newStepText}
                  onChangeText={setNewStepText}
                  onSubmitEditing={handleAddStep}
                  returnKeyType="done"
                />
                <TouchableOpacity
                  style={[styles.addStepButton, !newStepText.trim() && styles.addStepButtonDisabled]}
                  onPress={handleAddStep}
                  disabled={!newStepText.trim()}
                >
                  <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.quoteContainer}>
              <Ionicons name="heart" size={20} color="#fbbf24" />
              <Text style={styles.quoteText}>{randomQuote}</Text>
            </View>

            <TouchableOpacity
              style={styles.doneButton}
              onPress={handleMarkDone}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark-circle" size={24} color="#fff" />
              <Text style={styles.doneButtonText}>Mark as Done</Text>
            </TouchableOpacity>

            <View style={{ height: 24 }} />
          </ScrollView>
        </KeyboardAvoidingView>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  placeholder: {
    width: 44,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  worryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    marginBottom: 24,
  },
  worryText: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  progressContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  progressPercent: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fbbf24',
    borderRadius: 4,
  },
  progressCount: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 8,
  },
  stepsContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#fbbf24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#fbbf24',
  },
  stepContent: {
    flex: 1,
    marginLeft: 12,
  },
  stepText: {
    fontSize: 16,
    color: '#fff',
  },
  stepTextCompleted: {
    textDecorationLine: 'line-through',
    color: 'rgba(255, 255, 255, 0.5)',
  },
  focusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  focusText: {
    fontSize: 12,
    color: '#fbbf24',
    fontWeight: '500',
  },
  stepActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  addStepContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  addStepInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
  },
  addStepButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#fbbf24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addStepButtonDisabled: {
    opacity: 0.5,
  },
  quoteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 24,
  },
  quoteText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    fontStyle: 'italic',
  },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8b5cf6',
    borderRadius: 16,
    padding: 18,
    gap: 10,
  },
  doneButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  errorText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 100,
  },
  linkText: {
    fontSize: 16,
    color: '#fbbf24',
    textAlign: 'center',
    marginTop: 16,
  },
});
