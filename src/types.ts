export type Goal = "build_muscle" | "stay_active" | "eat_better";

export interface Profile {
  name: string;
  age: number;
  weight: number;
  goal: Goal;
  avatarUrl: string;
}

export interface MacroValues {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
}

export interface MealLog {
  id: string;
  name: string;
  type: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  prepTime: string;
  imageUrl: string;
  description?: string;
  benefit?: string;
  badge?: string;
  ingredients?: string[];
  instructions?: string[];
}

export interface Milestone {
  id: string;
  name: string;
  subtitle: string;
  unlocked: boolean;
  colorType: "teal" | "orange" | "gray";
  iconName: "Flame" | "Apple" | "Droplet" | "Sparkles";
}

export interface WeightEntry {
  label: string;
  value: number;
}

export interface AppState {
  profile: Profile;
  waterIntake: number; // in glasses out of 8
  mealLogs: MealLog[];
  weightHistory: WeightEntry[];
  streak: number;
  challengeJoined: boolean;
  recipeSavedIds: string[];
}
