
export type TaskCategory = 'Habit' | 'Work' | 'Personal' | 'Health' | 'Leisure';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  dueDate: string;
  isCompleted: boolean;
  createdAt: string;
}

export type PetType = 'Bloomie' | 'Sparky' | 'Misty';

export type GrowthStage = 'egg' | 'hatchling' | 'juvenile' | 'adult';

export interface PetState {
  id: string;
  name: string;
  type: PetType;
  stage: GrowthStage;
  totalExperience: number;
}

export interface UserProfile {
  username: string;
  selectedPetId: string | null;
  tasksCompletedTotal: number;
  streakDays: number;
  lastCompletedDate: string | null;
}
