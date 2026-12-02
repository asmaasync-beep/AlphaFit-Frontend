import {
  FitnessGoal,
  FitnessLevel,
  Gender,
  WorkoutFrequency,
  WorkoutPreference,
} from './onboarding';

export interface UserProfile {
  id: string; // Unique user ID
  fullName: string;
  handle?: string; // e.g., @username or email
  avatarUrl?: string; // URL to user's profile picture
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  fitnessGoal: FitnessGoal;
  fitnessLevel: FitnessLevel;
  workoutPreferences: WorkoutPreference[];
  workoutFrequency: WorkoutFrequency;
  onboardingCompleted: boolean;
  // Calculated metrics
  bmi?: number;
  // Optional: Stats/Streaks/Activity Summary
  streaks?: {
    current: number;
    longest: number;
  };
  activitySummary?: {
    totalWorkouts: number;
    totalHours: number;
    caloriesBurned: number;
  };
  // Optional: Preferences/Settings (can be separate or integrated)
  notificationsEnabled?: boolean;
  darkModeEnabled?: boolean;
}

// Helper to calculate BMI
export const calculateBMI = (weightKg: number, heightCm: number): number | undefined => {
  if (weightKg > 0 && heightCm > 0) {
    const heightM = heightCm / 100;
    return parseFloat((weightKg / (heightM * heightM)).toFixed(2));
  }
  return undefined;
};

// Default/fallback user profile for loading states or new users
export const defaultUserProfile: UserProfile = {
  id: 'mock-user-123',
  fullName: 'Guest User',
  handle: 'guest@alphafit.com',
  age: 0,
  gender: 'prefer_not_to_say',
  heightCm: 0,
  weightKg: 0,
  fitnessGoal: 'improve_fitness',
  fitnessLevel: 'beginner',
  workoutPreferences: [],
  workoutFrequency: 'one_two',
  onboardingCompleted: false,
};
