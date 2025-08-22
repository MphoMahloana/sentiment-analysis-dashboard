
import React from 'react';
import type { AnalysisResult } from '../types';
import { ResultCard } from './ResultCard';

interface AnalysisResultDisplayProps {
  results: AnalysisResult[];
}

export const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ results }) => {
  return (
    <div className="space-y-8">
      {results.map((result) => (
        <ResultCard key={result.id} result={result} />
      ))}
    </div>
  );
};
