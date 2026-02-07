import AsyncStorage from '@react-native-async-storage/async-storage';
import { Worry } from '../types/worry';

const WORRIES_KEY = 'braindump_worries';

export const saveWorries = async (worries: Worry[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(WORRIES_KEY, JSON.stringify(worries));
  } catch (error) {
    console.error('Error saving worries:', error);
    throw error;
  }
};

export const loadWorries = async (): Promise<Worry[]> => {
  try {
    const data = await AsyncStorage.getItem(WORRIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading worries:', error);
    return [];
  }
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
