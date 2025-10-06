'use client';

import { ChefHat } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-4 flex items-center">
          <ChefHat className="mr-2 h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold">FridgeChef</span>
        </Link>
      </div>
    </header>
  );
}
