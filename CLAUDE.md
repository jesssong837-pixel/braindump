# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BrainDump is a React Native/Expo mobile app for managing worries using the "Worry Time" technique. Users brain-dump worries and categorize them into four buckets: Do Now, Step by Step, Wait & See, and Unsorted. Data is stored locally using AsyncStorage.

## Development Commands

```bash
# Start development server (opens interactive menu)
npm start

# Run on specific platform
npm run web        # Web browser
npm run android    # Android emulator/device
npm run ios        # iOS simulator/device
```

## Architecture

### File-Based Routing (Expo Router)
Routes are defined by file structure in `app/`:
- `app/_layout.tsx` - Root layout with WorryProvider context
- `app/index.tsx` - Home/welcome screen
- `app/buckets.tsx` - Grid view of all buckets
- `app/bucket/[bucketId].tsx` - Dynamic route for bucket detail view
- `app/triage/[worryId].tsx` - Categorization screen for a worry
- `app/step-by-step/[worryId].tsx` - Micro-step planning screen

### State Management
All worry state is managed in `src/context/WorryContext.tsx`:
- Provides `useWorries()` hook for accessing state and actions
- Persists data to AsyncStorage automatically
- CRUD operations: `addWorry`, `moveWorry`, `deleteWorry`
- Micro-step operations: `addMicroStep`, `toggleMicroStep`, `deleteMicroStep`

### Data Model (`src/types/worry.ts`)
```typescript
type BucketType = 'unsorted' | 'do-now' | 'step-by-step' | 'wait-and-see';

interface Worry {
  id: string;
  text: string;
  bucket: BucketType;
  createdAt: number;
  microSteps?: MicroStep[];
}
```

### Key Technologies
- **Expo SDK 54** with New Architecture enabled
- **Expo Router** for file-based navigation
- **TypeScript** with strict mode
- **AsyncStorage** for persistence
- **React Context** for state management

### Design System
- Dark theme with purple accent (#7c3aed)
- Background gradients: #1a1a2e → #16213e → #0f3460
- Responsive sizing for phone vs tablet (768px breakpoint)
- Uses Ionicons for all icons
