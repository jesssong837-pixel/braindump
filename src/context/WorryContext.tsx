import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Worry, BucketType, MicroStep } from '../types/worry';
import { saveWorries, loadWorries, generateId } from '../utils/storage';

interface WorryContextType {
  worries: Worry[];
  isLoading: boolean;
  addWorry: (text: string) => Promise<Worry>;
  updateWorryBucket: (worryId: string, bucket: BucketType) => Promise<void>;
  updateWorryNotes: (worryId: string, notes: string) => Promise<void>;
  deleteWorry: (worryId: string) => Promise<void>;
  getWorryById: (worryId: string) => Worry | undefined;
  getWorriesByBucket: (bucket: BucketType) => Worry[];
  addMicroStep: (worryId: string, stepText: string) => Promise<void>;
  toggleMicroStep: (worryId: string, stepId: string) => Promise<void>;
  setFocusStep: (worryId: string, stepId: string) => Promise<void>;
  deleteMicroStep: (worryId: string, stepId: string) => Promise<void>;
  clearDoneBucket: () => Promise<void>;
}

const WorryContext = createContext<WorryContextType | undefined>(undefined);

export const useWorries = (): WorryContextType => {
  const context = useContext(WorryContext);
  if (!context) {
    throw new Error('useWorries must be used within a WorryProvider');
  }
  return context;
};

interface WorryProviderProps {
  children: ReactNode;
}

export const WorryProvider: React.FC<WorryProviderProps> = ({ children }) => {
  const [worries, setWorries] = useState<Worry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadWorries().then((loaded) => {
      setWorries(loaded);
      setIsLoading(false);
    });
  }, []);

  const persistWorries = async (newWorries: Worry[]) => {
    setWorries(newWorries);
    await saveWorries(newWorries);
  };

  const addWorry = async (text: string): Promise<Worry> => {
    const newWorry: Worry = {
      id: generateId(),
      text,
      bucket: 'unsorted',
      createdAt: new Date().toISOString(),
    };
    await persistWorries([...worries, newWorry]);
    return newWorry;
  };

  const updateWorryBucket = async (worryId: string, bucket: BucketType): Promise<void> => {
    const updated = worries.map((w) => {
      if (w.id === worryId) {
        const updatedWorry = { ...w, bucket };
        if (bucket === 'step-by-step' && !w.microSteps) {
          updatedWorry.microSteps = [];
        }
        return updatedWorry;
      }
      return w;
    });
    await persistWorries(updated);
  };

  const updateWorryNotes = async (worryId: string, notes: string): Promise<void> => {
    const updated = worries.map((w) =>
      w.id === worryId ? { ...w, notes } : w
    );
    await persistWorries(updated);
  };

  const deleteWorry = async (worryId: string): Promise<void> => {
    const filtered = worries.filter((w) => w.id !== worryId);
    await persistWorries(filtered);
  };

  const getWorryById = (worryId: string): Worry | undefined => {
    return worries.find((w) => w.id === worryId);
  };

  const getWorriesByBucket = (bucket: BucketType): Worry[] => {
    return worries.filter((w) => w.bucket === bucket);
  };

  const addMicroStep = async (worryId: string, stepText: string): Promise<void> => {
    const updated = worries.map((w) => {
      if (w.id === worryId) {
        const newStep: MicroStep = {
          id: generateId(),
          text: stepText,
          completed: false,
          isFocus: (w.microSteps?.length ?? 0) === 0,
        };
        return {
          ...w,
          microSteps: [...(w.microSteps || []), newStep],
        };
      }
      return w;
    });
    await persistWorries(updated);
  };

  const toggleMicroStep = async (worryId: string, stepId: string): Promise<void> => {
    const updated = worries.map((w) => {
      if (w.id === worryId && w.microSteps) {
        return {
          ...w,
          microSteps: w.microSteps.map((s) =>
            s.id === stepId ? { ...s, completed: !s.completed } : s
          ),
        };
      }
      return w;
    });
    await persistWorries(updated);
  };

  const setFocusStep = async (worryId: string, stepId: string): Promise<void> => {
    const updated = worries.map((w) => {
      if (w.id === worryId && w.microSteps) {
        return {
          ...w,
          microSteps: w.microSteps.map((s) => ({
            ...s,
            isFocus: s.id === stepId,
          })),
        };
      }
      return w;
    });
    await persistWorries(updated);
  };

  const deleteMicroStep = async (worryId: string, stepId: string): Promise<void> => {
    const updated = worries.map((w) => {
      if (w.id === worryId && w.microSteps) {
        return {
          ...w,
          microSteps: w.microSteps.filter((s) => s.id !== stepId),
        };
      }
      return w;
    });
    await persistWorries(updated);
  };

  const clearDoneBucket = async (): Promise<void> => {
    const filtered = worries.filter((w) => w.bucket !== 'done');
    await persistWorries(filtered);
  };

  return (
    <WorryContext.Provider
      value={{
        worries,
        isLoading,
        addWorry,
        updateWorryBucket,
        updateWorryNotes,
        deleteWorry,
        getWorryById,
        getWorriesByBucket,
        addMicroStep,
        toggleMicroStep,
        setFocusStep,
        deleteMicroStep,
        clearDoneBucket,
      }}
    >
      {children}
    </WorryContext.Provider>
  );
};
