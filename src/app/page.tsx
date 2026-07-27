import { Suspense } from 'react';
import HomeClient from '@/components/HomeClient';

export default function HomePage() {
  return (
    <div className="space-y-12 pb-16">
      <Suspense fallback={
        <div className="py-24 flex flex-col items-center justify-center gap-4 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-blue-600 dark:border-zinc-800 dark:border-t-blue-500" />
          <p className="text-zinc-500 dark:text-zinc-400 font-medium text-sm">Loading tools index...</p>
        </div>
      }>
        <HomeClient />
      </Suspense>
    </div>
  );
}
