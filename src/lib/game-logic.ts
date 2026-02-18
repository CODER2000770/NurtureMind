
import { GrowthStage } from './types';

export const getGrowthStage = (experience: number): GrowthStage => {
  if (experience < 5) return 'egg';
  if (experience < 15) return 'hatchling';
  if (experience < 35) return 'juvenile';
  return 'adult';
};

export const getPetImageHint = (type: string, stage: GrowthStage): string => {
  const typeLower = type.toLowerCase();
  if (stage === 'egg') return `${typeLower} egg`;
  if (stage === 'hatchling') return `cute ${typeLower} baby`;
  if (stage === 'juvenile') return `${typeLower} creature`;
  return `${typeLower} dragon creature`;
};

export const PET_TEMPLATES = [
  {
    type: 'Bloomie' as const,
    description: 'A nurturing spirit of the forest that thrives on consistency.',
    color: 'bg-green-100',
    accentColor: 'text-green-600',
  },
  {
    type: 'Sparky' as const,
    description: 'A high-energy electric companion fueled by productivity.',
    color: 'bg-yellow-100',
    accentColor: 'text-yellow-600',
  },
  {
    type: 'Misty' as const,
    description: 'A calm aquatic creature that brings peace to your daily flow.',
    color: 'bg-blue-100',
    accentColor: 'text-blue-600',
  }
];
