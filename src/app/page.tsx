"use client"

import React, { useState, useEffect } from 'react';
import { useNurtureStore } from '@/lib/store';
import { PetSelection } from '@/components/onboarding/PetSelection';
import { PetCard } from '@/components/dashboard/PetCard';
import { TaskItem } from '@/components/dashboard/TaskItem';
import { AddTaskDialog } from '@/components/dashboard/AddTaskDialog';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { Settings, Bell, Target, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { petTaskGuidance, PetTaskGuidanceOutput } from '@/ai/flows/pet-task-guidance-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Home() {
  const store = useNurtureStore();
  const [guidance, setGuidance] = useState<PetTaskGuidanceOutput | null>(null);
  const [isLoadingGuidance, setIsLoadingGuidance] = useState(false);

  useEffect(() => {
    const fetchGuidance = async () => {
      if (!store.pet || store.tasks.length === 0) return;
      
      setIsLoadingGuidance(true);
      try {
        const today = new Date().toISOString().split('T')[0];
        const dueToday = store.tasks.filter(t => t.dueDate.startsWith(today));
        const overdue = store.tasks.filter(t => !t.isCompleted && new Date(t.dueDate) < new Date());
        const upcoming = store.tasks.filter(t => !t.isCompleted && new Date(t.dueDate) > new Date());

        const result = await petTaskGuidance({
          petGrowthStage: store.pet.stage,
          totalTasksDueToday: dueToday.length,
          completedTasksToday: dueToday.filter(t => t.isCompleted).length,
          overdueTasks: overdue.map(t => t.title),
          upcomingTasks: upcoming.map(t => t.title).slice(0, 3),
          taskCompletionStreak: store.profile.streakDays,
        });
        setGuidance(result);
      } catch (error) {
        console.error("Guidance Error:", error);
      } finally {
        setIsLoadingGuidance(false);
      }
    };

    if (store.pet) {
      fetchGuidance();
    }
  }, [store.tasks, store.pet, store.profile.streakDays]);

  if (store.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <div className="text-2xl font-bold text-primary animate-pulse">Nurturing...</div>
        </div>
      </div>
    );
  }

  if (!store.pet) {
    return (
      <main className="min-h-screen bg-background">
        <PetSelection onSelect={store.selectPet} />
      </main>
    );
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const completedToday = store.tasks.filter(t => t.isCompleted && t.createdAt.startsWith(todayStr)).length;
  const activeTasks = store.tasks.filter(t => !t.isCompleted).length;

  return (
    <div className="min-h-screen bg-background text-foreground pb-12">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
        <div className="container max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold font-headline tracking-tight text-primary">NurtureMind</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-full text-primary hover:bg-primary/10">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-primary hover:bg-primary/10">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Pet & Stats (Left Column) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <PetCard 
              pet={store.pet} 
              tasksCompletedToday={completedToday} 
              totalTasksCompleted={store.profile.tasksCompletedTotal} 
            />
            
            {guidance && (
              <Alert className={`border-none shadow-md ${
                guidance.adviceCategory === 'warning' ? 'bg-red-50' : 
                guidance.adviceCategory === 'celebration' ? 'bg-green-50' : 'bg-blue-50'
              }`}>
                {guidance.adviceCategory === 'warning' ? <AlertCircle className="h-4 w-4 text-red-600" /> : <Sparkles className="h-4 w-4 text-primary" />}
                <AlertTitle className="font-bold capitalize">{guidance.adviceCategory} Advice</AlertTitle>
                <AlertDescription className="text-xs italic">
                  "{guidance.message}"
                </AlertDescription>
              </Alert>
            )}

            <StatsOverview profile={store.profile} activeTasks={activeTasks} />
          </div>

          {/* Task Management (Right Column) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-4xl font-bold font-headline text-slate-800">Your Journey</h2>
                <p className="text-muted-foreground mt-1">Nurture {store.pet.name} by checking off your daily goals.</p>
              </div>
              <div className="hidden sm:block">
                <AddTaskDialog onAdd={store.addTask} />
              </div>
            </div>

            <div className="block sm:hidden">
              <AddTaskDialog onAdd={store.addTask} />
            </div>

            <div className="space-y-4">
              {store.tasks.length === 0 ? (
                <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 animate-bounce">
                     <Target className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-700">No Tasks Yet</h3>
                  <p className="text-muted-foreground italic px-6 text-center max-w-sm">Every epic journey starts with a single step. Add your first task above!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {store.tasks.map((task) => (
                    <TaskItem 
                      key={task.id} 
                      task={task} 
                      onToggle={store.toggleTask} 
                      onDelete={store.deleteTask} 
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
