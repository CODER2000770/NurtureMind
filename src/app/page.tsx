
"use client"

import React from 'react';
import { useNurtureStore } from '@/lib/store';
import { PetSelection } from '@/components/onboarding/PetSelection';
import { PetCard } from '@/components/dashboard/PetCard';
import { TaskItem } from '@/components/dashboard/TaskItem';
import { AddTaskDialog } from '@/components/dashboard/AddTaskDialog';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LogOut, Settings, Bell, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const store = useNurtureStore();

  if (store.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-2xl font-bold text-primary">Nurturing...</div>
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

  const today = new Date().toISOString().split('T')[0];
  const completedToday = store.tasks.filter(t => t.isCompleted && t.createdAt.startsWith(today)).length;
  const activeTasks = store.tasks.filter(t => !t.isCompleted).length;

  return (
    <div className="min-h-screen bg-background text-foreground pb-12">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
        <div className="container max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xs">NM</span>
            </div>
            <h1 className="text-xl font-bold font-headline tracking-tight text-primary">NurtureMind</h1>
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
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <PetCard 
              pet={store.pet} 
              tasksCompletedToday={completedToday} 
              totalTasksCompleted={store.profile.tasksCompletedTotal} 
            />
            <StatsOverview profile={store.profile} activeTasks={activeTasks} />
          </div>

          {/* Task Management (Right Column) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold font-headline">Today's Tasks</h2>
                <p className="text-muted-foreground">Focus on small wins to help {store.pet.name} grow.</p>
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
                <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-primary/20">
                  <p className="text-muted-foreground italic mb-4">No tasks found. Every journey starts with a single step!</p>
                  <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary">
                     <Target className="w-10 h-10" />
                  </div>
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
