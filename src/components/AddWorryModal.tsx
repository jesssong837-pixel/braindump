import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  useWindowDimensions,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AddWorryModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (text: string) => void;
}

export const AddWorryModal: React.FC<AddWorryModalProps> = ({
  visible,
  onClose,
  onSubmit,
}) => {
  const [text, setText] = useState('');
  const { width } = useWindowDimensions();

  // Determine if it's a large screen (tablet/iPad)
  const isLargeScreen = width >= 768;

  // Responsive sizing
  const modalWidth = isLargeScreen
    ? Math.min(width * 0.6, 560)
    : Math.min(width * 0.9, 400);

  const sizes = {
    padding: isLargeScreen ? 32 : 24,
    titleFont: isLargeScreen ? 28 : 24,
    subtitleFont: isLargeScreen ? 18 : 16,
    inputFont: isLargeScreen ? 18 : 16,
    inputHeight: isLargeScreen ? 160 : 120,
    buttonFont: isLargeScreen ? 20 : 18,
    buttonPadding: isLargeScreen ? 20 : 16,
    iconSize: isLargeScreen ? 28 : 24,
    arrowSize: isLargeScreen ? 24 : 20,
    borderRadius: isLargeScreen ? 28 : 24,
  };

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text.trim());
      setText('');
      onClose();
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent statusBarTranslucent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
              <View style={[
                styles.modalContainer,
                {
                  width: modalWidth,
                  padding: sizes.padding,
                  paddingBottom: sizes.padding + 8,
                  borderRadius: sizes.borderRadius,
                }
              ]}>
                <View style={styles.header}>
                  <Text style={[styles.title, { fontSize: sizes.titleFont }]}>
                    What's on your mind?
                  </Text>
                  <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                    <Ionicons name="close" size={sizes.iconSize} color="#9ca3af" />
                  </TouchableOpacity>
                </View>

                <Text style={[styles.subtitle, { fontSize: sizes.subtitleFont }]}>
                  Let it out. You can sort it later.
                </Text>

                <TextInput
                  style={[
                    styles.input,
                    {
                      fontSize: sizes.inputFont,
                      minHeight: sizes.inputHeight,
                      padding: sizes.padding * 0.67,
                      borderRadius: sizes.borderRadius * 0.67,
                    }
                  ]}
                  placeholder="Type your worry here..."
                  placeholderTextColor="#6b7280"
                  value={text}
                  onChangeText={setText}
                  multiline
                  numberOfLines={isLargeScreen ? 6 : 4}
                  textAlignVertical="top"
                  autoFocus
                />

                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    {
                      padding: sizes.buttonPadding,
                      borderRadius: sizes.borderRadius * 0.67,
                    },
                    !text.trim() && styles.submitButtonDisabled
                  ]}
                  onPress={handleSubmit}
                  disabled={!text.trim()}
                >
                  <Text style={[styles.submitButtonText, { fontSize: sizes.buttonFont }]}>
                    Add Worry
                  </Text>
                  <Ionicons name="arrow-forward" size={sizes.arrowSize} color="#fff" />
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 80,
    ...Platform.select({
      web: {
        justifyContent: 'center',
        paddingTop: 0,
      },
    }),
  },
  modalContainer: {
    backgroundColor: '#1f2937',
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    padding: 4,
  },
  subtitle: {
    color: '#9ca3af',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#374151',
    color: '#fff',
    marginBottom: 20,
    ...Platform.select({
      web: {
        outlineStyle: 'none' as any,
      },
    }),
  },
  submitButton: {
    backgroundColor: '#7c3aed',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
