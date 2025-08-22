
import React from 'react';
import type { Keyword } from '../types';
import { Sentiment } from '../types';

interface KeywordsDisplayProps {
  keywords: Keyword[];
}

const sentimentStyles: Record<Sentiment, string> = {
  [Sentiment.POSITIVE]: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
  [Sentiment.NEGATIVE]: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
  [Sentiment.NEUTRAL]: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

export const KeywordsDisplay: React.FC<KeywordsDisplayProps> = ({ keywords }) => {
  if (!keywords || keywords.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No keywords identified.</p>;
  }

  // Sort keywords by importance, descending
  const sortedKeywords = [...keywords].sort((a, b) => b.importance - a.importance);

  return (
    <div className="flex flex-wrap gap-2">
      {sortedKeywords.map((keyword, index) => (
        <span
          key={index}
          className={`px-3 py-1 rounded-full text-sm font-medium ${sentimentStyles[keyword.sentiment]}`}
        >
          {keyword.word}
        </span>
      ))}
    </div>
  );
};
