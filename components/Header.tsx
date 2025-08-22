
import React from 'react';
import { BarChartIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <div className="flex items-center gap-3 text-brand-primary dark:text-brand-secondary">
          <BarChartIcon className="h-8 w-8" />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-800 dark:text-gray-200">
            Sentiment Analysis Dashboard
          </h1>
        </div>
      </div>
    </header>
  );
};
