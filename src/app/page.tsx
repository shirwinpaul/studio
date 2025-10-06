'use client';

import { useState } from 'react';
import type { GenerateRecipesFromIngredientsOutput } from '@/ai/flows/generate-recipes-from-ingredients';
import { IngredientForm } from '@/components/ingredient-form';
import { RecipeCard } from '@/components/recipe-card';
import { Header } from '@/components/header';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function Home() {
  const [recipe, setRecipe] =
    useState<GenerateRecipesFromIngredientsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex min-h-screen flex-col bg-background font-body">
      <Header />
      <main className="flex-1">
        <section className="relative h-80 w-full text-white md:h-96">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center">
            <h1 className="font-headline text-4xl font-bold drop-shadow-lg md:text-6xl">
              Unlock Your Inner Chef
            </h1>
            <p className="mt-4 max-w-3xl text-lg drop-shadow-md md:text-xl">
              Tell us what's in your fridge, and we'll create a delicious recipe
              just for you. No more food waste, just great meals.
            </p>
          </div>
        </section>

        <div className="container relative z-10 mx-auto -mt-20 px-4 py-8 md:-mt-24 md:py-12">
          <IngredientForm
            isLoading={isLoading}
            setRecipe={setRecipe}
            setIsLoading={setIsLoading}
          />

          <div className="mt-8">
            {isLoading && (
              <Card className="mx-auto w-full max-w-3xl">
                <CardHeader>
                  <Skeleton className="h-8 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <Skeleton className="h-6 w-1/4" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                </CardContent>
              </Card>
            )}
            {recipe && !isLoading && <RecipeCard recipe={recipe} />}
          </div>
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        <p>Designed by FridgeChef &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
