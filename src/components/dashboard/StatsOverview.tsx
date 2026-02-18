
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
    { label: 'Total Growth', value: profile.tasksCompletedTotal, icon: Trophy, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Focusing On', value: activeTasks, icon: Target, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Completed', value: profile.tasksCompletedTotal, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex items-center gap-3">
            <div className={cn("p-2 rounded-xl", stat.bg)}>
              <stat.icon className={cn("w-5 h-5", stat.color)} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <p className="text-lg font-bold">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
