
import React, { useState, useRef, useEffect } from 'react';
import type { AnalysisResult } from '../types';
import { DownloadIcon } from './Icons';

interface ExportButtonProps {
  results: AnalysisResult[];
}

const downloadFile = (filename: string, content: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const convertToCSV = (data: AnalysisResult[]): string => {
  if (data.length === 0) return '';

  const headers = [
    'id',
    'overallSentiment',
    'positiveScore',
    'negativeScore',
    'neutralScore',
    'explanation',
    'keywords',
    'originalText',
  ];

  const escapeCSVField = (field: string) => `"${field.replace(/"/g, '""')}"`;

  const rows = data.map(row => {
    const keywords = JSON.stringify(row.keywords);

    return [
      row.id,
      row.overallSentiment,
      row.sentimentScores.positive,
      row.sentimentScores.negative,
      row.sentimentScores.neutral,
      escapeCSVField(row.explanation),
      escapeCSVField(keywords),
      escapeCSVField(row.originalText),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
};

export const ExportButton: React.FC<ExportButtonProps> = ({ results }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleExportJSON = () => {
    const jsonString = JSON.stringify(results, null, 2);
    downloadFile('sentiment_analysis.json', jsonString, 'application/json');
    setIsOpen(false);
  };

  const handleExportCSV = () => {
    const csvString = convertToCSV(results);
    downloadFile('sentiment_analysis.csv', csvString, 'text/csv;charset=utf-8;');
    setIsOpen(false);
  };

  if (results.length === 0) {
    return null;
  }

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-brand-secondary transition-colors"
          id="menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <DownloadIcon className="h-5 w-5" />
          Export
        </button>
      </div>

      {isOpen && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1" role="none">
            <button
              onClick={handleExportCSV}
              className="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 block w-full text-left px-4 py-2 text-sm"
              role="menuitem"
            >
              Export as CSV
            </button>
            <button
              onClick={handleExportJSON}
              className="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 block w-full text-left px-4 py-2 text-sm"
              role="menuitem"
            >
              Export as JSON
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
