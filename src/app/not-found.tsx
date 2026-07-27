import React from 'react';
import Link from 'next/link';
import { FileQuestion, Home, Layers } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function NotFound() {
  return (
    <div className="py-24 sm:py-32 flex flex-col items-center justify-center text-center px-4 space-y-6">
      
      {/* Icon */}
      <div className="h-16 w-16 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-400 dark:text-zinc-505 shadow-xs">
        <FileQuestion className="h-8 w-8 stroke-[1.5]" />
      </div>

      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          404 - Page Not Found
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
          The page you are looking for does not exist, has been moved, or is temporarily unavailable.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
        <Link 
          href="/" 
          className={cn(
            buttonVariants({ variant: 'default', size: 'lg' }),
            "bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-sm h-11 px-6 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer border-none"
          )}
        >
          <Home className="h-4 w-4" />
          <span>Go Back Home</span>
        </Link>
        <Link 
          href="/categories" 
          className={cn(
            buttonVariants({ variant: 'outline', size: 'lg' }),
            "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-semibold rounded-xl h-11 px-6 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
          )}
        >
          <Layers className="h-4 w-4" />
          <span>Browse Categories</span>
        </Link>
      </div>

    </div>
  );
}
