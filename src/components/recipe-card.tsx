'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { GenerateRecipesFromIngredientsOutput } from '@/ai/flows/generate-recipes-from-ingredients';
import { Utensils } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface RecipeCardProps {
  recipe: GenerateRecipesFromIngredientsOutput;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const instructions = recipe.instructions
    .split(/\n/)
    .map(step => step.trim().replace(/^\d+\.\s*/, ''))
    .filter(Boolean);

  return (
    <div className="animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
      <Card className="mx-auto w-full max-w-3xl overflow-hidden shadow-lg">
        <CardHeader className="bg-muted/50">
          <CardTitle className="font-headline flex items-center gap-3 text-3xl">
            <Utensils className="h-8 w-8 text-primary" />
            {recipe.recipeName}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-base">
          <h3 className="font-headline mb-4 text-2xl font-bold">
            Instructions
          </h3>
          <Separator className="mb-6" />
          <ol className="list-inside list-decimal space-y-4">
            {instructions.map((step, index) => (
              <li key={index} className="pl-2 leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
