export type BucketType = 'unsorted' | 'do-now' | 'step-by-step' | 'wait-and-see' | 'done';

export interface MicroStep {
  id: string;
  text: string;
  completed: boolean;
  isFocus: boolean;
}

export interface Worry {
  id: string;
  text: string;
  bucket: BucketType;
  createdAt: string;
  microSteps?: MicroStep[];
  notes?: string;
}

export interface BucketInfo {
  id: BucketType;
  name: string;
  icon: string;
  color: string;
  gradientColors: [string, string];
  description: string;
}

export const BUCKETS: Record<BucketType, BucketInfo> = {
  'unsorted': {
    id: 'unsorted',
    name: 'Unsorted',
    icon: 'layers',
    color: '#6b7280',
    gradientColors: ['#6b7280', '#52525b'],
    description: 'Worries waiting to be sorted',
  },
  'do-now': {
    id: 'do-now',
    name: 'Do Now',
    icon: 'flash',
    color: '#22c55e',
    gradientColors: ['#4ade80', '#22c55e'],
    description: 'Take immediate action',
  },
  'step-by-step': {
    id: 'step-by-step',
    name: 'Step by Step',
    icon: 'footsteps',
    color: '#f59e0b',
    gradientColors: ['#fbbf24', '#f59e0b'],
    description: 'Break it down into steps',
  },
  'wait-and-see': {
    id: 'wait-and-see',
    name: 'Wait & See',
    icon: 'time',
    color: '#3b82f6',
    gradientColors: ['#60a5fa', '#3b82f6'],
    description: 'Outside your control',
  },
  'done': {
    id: 'done',
    name: 'Done',
    icon: 'checkmark-circle',
    color: '#8b5cf6',
    gradientColors: ['#a78bfa', '#8b5cf6'],
    description: 'Completed worries',
  },
};
