'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  generateRecipesFromIngredients,
  type GenerateRecipesFromIngredientsOutput,
} from '@/ai/flows/generate-recipes-from-ingredients';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';

const FormSchema = z.object({
  ingredients: z.string().min(10, {
    message: 'Please list at least a few ingredients to get a good recipe.',
  }),
});

interface IngredientFormProps {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  setRecipe: (recipe: GenerateRecipesFromIngredientsOutput | null) => void;
}

export function IngredientForm({
  isLoading,
  setIsLoading,
  setRecipe,
}: IngredientFormProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      ingredients: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setRecipe(null);
    try {
      const result = await generateRecipesFromIngredients({
        ingredients: data.ingredients,
      });
      setRecipe(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description:
          'There was a problem generating your recipe. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-3xl">
          <Sparkles className="h-8 w-8 text-accent" />
          Create Your Recipe
        </CardTitle>
        <CardDescription>
          List your ingredients below, separated by commas. For example: chicken
          breast, rice, broccoli, soy sauce.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="ingredients"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Ingredients</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., chicken, tomatoes, pasta, cheese..."
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-6 text-lg"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-6 w-6" />
              )}
              {isLoading ? 'Creating...' : 'Generate Recipe'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
