"use client"

import React from 'react';
import { UserProfile } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Flame, Target, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsOverviewProps {
  profile: UserProfile;
  activeTasks: number;
}

export function StatsOverview({ profile, activeTasks }: StatsOverviewProps) {
  const stats = [
    { label: 'Streak', value: `${profile.streakDays} Days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Growth', value: profile.tasksCompletedTotal, icon: Trophy, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Focus', value: activeTasks, icon: Target, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Done', value: profile.tasksCompletedTotal, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
          <CardContent className="p-4 flex items-center gap-3 relative">
            <div className={cn("p-2 rounded-xl transition-transform group-hover:scale-110", stat.bg)}>
              <stat.icon className={cn("w-5 h-5", stat.color)} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              <p className="text-lg font-bold text-slate-800">{stat.value}</p>
            </div>
            <div className={cn("absolute -right-2 -bottom-2 w-8 h-8 opacity-10 rounded-full", stat.bg)} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
