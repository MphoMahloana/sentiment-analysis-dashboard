
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { SentimentScores } from '../types';

interface SentimentChartProps {
  scores: SentimentScores;
}

const COLORS = {
  positive: '#16a34a', // text-sentiment-positive
  negative: '#dc2626', // text-sentiment-negative
  neutral: '#6b7280', // text-sentiment-neutral
};

export const SentimentChart: React.FC<SentimentChartProps> = ({ scores }) => {
  const data = [
    { name: 'Positive', value: scores.positive },
    { name: 'Negative', value: scores.negative },
    { name: 'Neutral', value: scores.neutral },
  ].filter(d => d.value > 0); // Filter out zero values to avoid tiny slices

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = <T extends { cx: number, cy: number, midAngle: number, innerRadius: number, outerRadius: number, percent: number }>({ cx, cy, midAngle, innerRadius, outerRadius, percent }: T) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null; // Don't render label for very small slices

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderCustomizedLabel}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: 'rgba(31, 41, 55, 0.8)', // bg-gray-800 with opacity
            border: '1px solid #4b5563', // border-gray-600
            borderRadius: '0.5rem', // rounded-lg
            color: '#f9fafb', // text-gray-50
          }}
          formatter={(value: number) => `${(value * 100).toFixed(1)}%`}
        />
        <Legend iconSize={10} />
      </PieChart>
    </ResponsiveContainer>
  );
};
