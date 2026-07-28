import React from 'react';
import CategoryCard from './CategoryCard';
import { Category } from '@/types';

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="relative w-full mx-auto">
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
        {categories.map((category, index) => (
          <div 
            key={category.slug} 
            className="break-inside-avoid"
          >
            <CategoryCard category={category} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
