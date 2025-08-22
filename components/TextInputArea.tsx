
import React from 'react';
import { LoadingSpinner, SparklesIcon } from './Icons';

interface TextInputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const TextInputArea: React.FC<TextInputAreaProps> = ({ value, onChange, onAnalyze, isLoading }) => {
  return (
    <div className="flex flex-col gap-4">
      <label htmlFor="text-input" className="sr-only">Enter text to analyze</label>
      <textarea
        id="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your text here..."
        className="w-full h-40 p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 resize-none"
        disabled={isLoading}
      />
      <button
        onClick={onAnalyze}
        disabled={isLoading || !value.trim()}
        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary dark:bg-brand-secondary dark:hover:bg-blue-500 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <LoadingSpinner className="h-5 w-5 mr-3" />
            Analyzing...
          </>
        ) : (
          <>
            <SparklesIcon className="h-5 w-5 mr-2" />
            Analyze Sentiment
          </>
        )}
      </button>
    </div>
  );
};
