
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TextInputArea } from './components/TextInputArea';
import { AnalysisResultDisplay } from './components/AnalysisResultDisplay';
import { analyzeSentiment } from './services/geminiService';
import type { AnalysisResult } from './types';
import { Footer } from './components/Footer';
import { sampleTexts } from './constants';
import { LoadingSpinner, AlertTriangle } from './components/Icons';
import { ExportButton } from './components/ExportButton';

const App: React.FC = () => {
  const [textToAnalyze, setTextToAnalyze] = useState<string>('');
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!textToAnalyze.trim()) {
      setError("Please enter some text to analyze.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const result = await analyzeSentiment(textToAnalyze);
      setAnalysisResults(prevResults => [result, ...prevResults]);
      setTextToAnalyze(''); // Clear input after successful analysis
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [textToAnalyze]);

  const handleUseSample = (sample: string) => {
    setTextToAnalyze(sample);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-8">
            Analyze the sentiment of any text—from customer reviews to social media posts—and get instant insights with detailed explanations and keyword highlights.
          </p>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8">
            <TextInputArea
              value={textToAnalyze}
              onChange={setTextToAnalyze}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
            />
            {error && (
              <div className="mt-4 flex items-center bg-red-100 dark:bg-red-900/20 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg" role="alert">
                <AlertTriangle className="h-5 w-5 mr-3" />
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            <div className="mt-6">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Or try a sample:</p>
              <div className="flex flex-wrap gap-2">
                {sampleTexts.map((sample, index) => (
                  <button
                    key={index}
                    onClick={() => handleUseSample(sample.text)}
                    disabled={isLoading}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isLoading && analysisResults.length === 0 && (
            <div className="text-center py-16">
              <div className="flex justify-center items-center gap-4">
                <LoadingSpinner className="h-8 w-8 text-brand-secondary"/>
                <p className="text-xl text-gray-500 dark:text-gray-400">Analyzing sentiment...</p>
              </div>
            </div>
          )}

          {analysisResults.length > 0 && (
            <div className="mt-12">
               <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Analysis History</h2>
                <ExportButton results={analysisResults} />
              </div>
              <AnalysisResultDisplay results={analysisResults} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
