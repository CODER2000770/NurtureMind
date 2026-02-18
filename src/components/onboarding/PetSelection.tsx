
"use client"

import React, { useState } from 'react';
import { PET_TEMPLATES } from '@/lib/game-logic';
import { PetType } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PetSelectionProps {
  onSelect: (type: PetType, name: string) => void;
}

export function PetSelection({ onSelect }: PetSelectionProps) {
  const [selectedType, setSelectedType] = useState<PetType | null>(null);
  const [petName, setPetName] = useState('');

  const handleStart = () => {
    if (selectedType && petName) {
      onSelect(selectedType, petName);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold font-headline mb-4 text-primary">Welcome to NurtureMind</h1>
        <p className="text-xl text-muted-foreground">Choose your companion to begin your productivity journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {PET_TEMPLATES.map((pet) => (
          <Card 
            key={pet.type}
            className={cn(
              "cursor-pointer transition-all hover:scale-105 border-4",
              selectedType === pet.type ? "border-accent ring-4 ring-accent/20" : "border-transparent",
              pet.color
            )}
            onClick={() => setSelectedType(pet.type)}
          >
            <CardContent className="p-6 text-center space-y-4">
              <div className="relative w-32 h-32 mx-auto">
                <Image 
                  src={`https://picsum.photos/seed/${pet.type}-egg/400/400`}
                  alt={pet.type}
                  width={200}
                  height={200}
                  className="object-contain"
                  data-ai-hint={`${pet.type.toLowerCase()} egg`}
                />
              </div>
              <h3 className={cn("text-2xl font-bold", pet.accentColor)}>{pet.type}</h3>
              <p className="text-sm opacity-80">{pet.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedType && (
        <div className="max-w-md mx-auto space-y-6 animate-in zoom-in-95 duration-300">
          <div className="space-y-2">
            <Label htmlFor="petName" className="text-lg font-medium">Give your {selectedType} a name</Label>
            <Input 
              id="petName" 
              value={petName} 
              onChange={(e) => setPetName(e.target.value)}
              placeholder="e.g., Sparky, Luna, Sprout"
              className="text-lg py-6 rounded-2xl bg-white shadow-sm"
              maxLength={15}
            />
          </div>
          <Button 
            onClick={handleStart} 
            disabled={!petName}
            className="w-full py-8 text-xl font-bold bg-accent hover:bg-accent/90 rounded-2xl shadow-xl transition-all"
          >
            Nurture your {selectedType}!
          </Button>
        </div>
      )}
    </div>
  );
}
