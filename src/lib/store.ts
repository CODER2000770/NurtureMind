
"use client"

import { useState, useEffect } from 'react';
import { Task, PetState, UserProfile, PetType } from './types';
import { getGrowthStage } from './game-logic';

const STORAGE_KEY = 'nurturemind_data';

interface AppData {
  tasks: Task[];
  pet: PetState | null;
  profile: UserProfile;
}

const initialData: AppData = {
  tasks: [],
  pet: null,
  profile: {
    username: 'Task Master',
    selectedPetId: null,
    tasksCompletedTotal: 0,
    streakDays: 0,
    lastCompletedDate: null,
  },
};

export function useNurtureStore() {
  const [data, setData] = useState<AppData>(initialData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored data", e);
      }
    }
    setIsLoading(false);
  }, []);

  const saveData = (newData: AppData) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  };

  const addTask = (task: Omit<Task, 'id' | 'isCompleted' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    const newData = { ...data, tasks: [newTask, ...data.tasks] };
    saveData(newData);
  };

  const toggleTask = (taskId: string) => {
    const newData = { ...data };
    const taskIndex = newData.tasks.findIndex(t => t.id === taskId);
    if (taskIndex > -1) {
      const task = newData.tasks[taskIndex];
      const becomingComplete = !task.isCompleted;
      task.isCompleted = becomingComplete;

      if (becomingComplete) {
        newData.profile.tasksCompletedTotal += 1;
        if (newData.pet) {
          newData.pet.totalExperience += 1;
          newData.pet.stage = getGrowthStage(newData.pet.totalExperience);
        }
        
        // Simple streak logic
        const today = new Date().toISOString().split('T')[0];
        if (newData.profile.lastCompletedDate !== today) {
           newData.profile.streakDays += 1;
           newData.profile.lastCompletedDate = today;
        }
      } else {
         // Optionally decrement experience if we want that mechanic
         // newData.profile.tasksCompletedTotal = Math.max(0, newData.profile.tasksCompletedTotal - 1);
      }
      saveData(newData);
    }
  };

  const deleteTask = (taskId: string) => {
    const newData = { ...data, tasks: data.tasks.filter(t => t.id !== taskId) };
    saveData(newData);
  };

  const selectPet = (type: PetType, name: string) => {
    const newPet: PetState = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type,
      stage: 'egg',
      totalExperience: 0,
    };
    const newData = { 
      ...data, 
      pet: newPet,
      profile: { ...data.profile, selectedPetId: newPet.id }
    };
    saveData(newData);
  };

  return {
    ...data,
    isLoading,
    addTask,
    toggleTask,
    deleteTask,
    selectPet,
  };
}
