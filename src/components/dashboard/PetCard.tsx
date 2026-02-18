
"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PetState, GrowthStage } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { petEncouragement } from '@/ai/flows/pet-encouragement-flow';

interface PetCardProps {
  pet: PetState;
  tasksCompletedToday: number;
  totalTasksCompleted: number;
}

export function PetCard({ pet, tasksCompletedToday, totalTasksCompleted }: PetCardProps) {
  const [aiMessage, setAiMessage] = useState<string>("Hello! Let's grow together today! ✨");
  const [isGenerating, setIsGenerating] = useState(false);

  // Experience for next stage
  const getNextStageExp = (stage: GrowthStage) => {
    if (stage === 'egg') return 5;
    if (stage === 'hatchling') return 15;
    if (stage === 'juvenile') return 35;
    return 100; // Final stage cap
  };

  const currentExp = pet.totalExperience;
  const targetExp = getNextStageExp(pet.stage);
  const progressPercent = Math.min(100, (currentExp / targetExp) * 100);

  useEffect(() => {
    const fetchEncouragement = async () => {
      setIsGenerating(true);
      try {
        const result = await petEncouragement({
          petName: pet.name,
          petEvolutionStage: pet.stage,
          tasksCompletedToday,
          totalTasksCompleted
        });
        setAiMessage(result.message);
      } catch (error) {
        console.error("AI Error:", error);
      } finally {
        setIsGenerating(false);
      }
    };

    const timer = setTimeout(() => {
        fetchEncouragement();
    }, 1000);

    return () => clearTimeout(timer);
  }, [tasksCompletedToday, pet.stage]);

  return (
    <Card className="overflow-hidden border-none shadow-xl bg-gradient-to-br from-white to-primary/10 transition-all hover:shadow-2xl">
      <CardContent className="p-8 flex flex-col items-center gap-6">
        <div className="relative w-48 h-48 group">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all duration-500 animate-pulse" />
          <Image
            src={`https://picsum.photos/seed/${pet.type}-${pet.stage}/400/400`}
            alt={pet.name}
            width={400}
            height={400}
            className="relative z-10 w-full h-full object-contain animate-float"
            data-ai-hint={`${pet.type.toLowerCase()} creature ${pet.stage}`}
          />
          <Badge className="absolute top-0 right-0 z-20 px-3 py-1 bg-accent text-white shadow-lg animate-bounce uppercase text-[10px] tracking-widest font-bold">
            {pet.stage}
          </Badge>
        </div>

        <div className="text-center space-y-2 w-full">
          <h2 className="text-3xl font-bold text-foreground font-headline">{pet.name}</h2>
          <p className="text-sm text-muted-foreground italic font-medium">Leveling up to next stage...</p>
          <div className="w-full space-y-1">
             <Progress value={progressPercent} className="h-3 bg-secondary" />
             <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                <span>{currentExp} EXP</span>
                <span>{targetExp} EXP</span>
             </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-primary/20 w-full relative">
          <div className="absolute -top-3 left-6 w-4 h-4 bg-white border-t border-l border-primary/20 rotate-45" />
          <p className={`text-sm leading-relaxed text-slate-700 ${isGenerating ? 'opacity-50' : 'opacity-100'}`}>
            {aiMessage}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
