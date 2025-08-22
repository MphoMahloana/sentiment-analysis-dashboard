
import React from 'react';
import type { AnalysisResult } from '../types';
import { Sentiment } from '../types';
import { SentimentChart } from './SentimentChart';
import { KeywordsDisplay } from './KeywordsDisplay';
import { ThumbsUp, ThumbsDown, MinusCircle } from './Icons';

interface ResultCardProps {
  result: AnalysisResult;
}

const sentimentConfig = {
  [Sentiment.POSITIVE]: {
    label: "Positive",
    icon: <ThumbsUp className="h-6 w-6" />,
    textColor: "text-sentiment-positive",
    bgColor: "bg-green-100 dark:bg-green-900/30",
  },
  [Sentiment.NEGATIVE]: {
    label: "Negative",
    icon: <ThumbsDown className="h-6 w-6" />,
    textColor: "text-sentiment-negative",
    bgColor: "bg-red-100 dark:bg-red-900/30",
  },
  [Sentiment.NEUTRAL]: {
    label: "Neutral",
    icon: <MinusCircle className="h-6 w-6" />,
    textColor: "text-sentiment-neutral",
    bgColor: "bg-gray-100 dark:bg-gray-700",
  },
};

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const config = sentimentConfig[result.overallSentiment];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
      <div className={`p-6 ${config.bgColor}`}>
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-full ${config.textColor}`}>
            {config.icon}
          </div>
          <h3 className={`text-2xl font-bold ${config.textColor}`}>{config.label}</h3>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <div>
          <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Original Text</h4>
          <blockquote className="text-gray-600 dark:text-gray-400 border-l-4 border-gray-200 dark:border-gray-600 pl-4 italic">
            "{result.originalText}"
          </blockquote>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Explanation</h4>
              <p className="text-gray-600 dark:text-gray-400">{result.explanation}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Keywords</h4>
              <KeywordsDisplay keywords={result.keywords} />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center">
            <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Sentiment Score Distribution</h4>
            <div className="w-full h-56">
                <SentimentChart scores={result.sentimentScores} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
