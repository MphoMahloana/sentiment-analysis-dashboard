
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 mt-auto">
      <div className="container mx-auto py-4 px-4 text-center text-gray-500 dark:text-gray-400">
        <p className="text-sm">
          Powered by Google's Gemini API. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};
