import React from 'react';
import CategoryCard from './CategoryCard';
import { Category } from '@/types';

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="relative w-full max-w-7xl mx-auto py-20 perspective-[2000px]">
      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-16 md:gap-x-12 md:gap-y-24" style={{ transformStyle: 'preserve-3d' }}>
        {categories.map((category, index) => (
          <div 
            key={category.slug} 
            className="relative"
            style={{
              zIndex: 50 - index,
            }}
          >
            <CategoryCard category={category} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
