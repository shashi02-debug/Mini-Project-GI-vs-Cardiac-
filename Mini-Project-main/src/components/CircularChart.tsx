import { useEffect, useState } from 'react';

interface CircularChartProps {
  cardiacRisk: number;
  giRisk: number;
}

export default function CircularChart({ cardiacRisk, giRisk }: CircularChartProps) {

  // ✅ SAFETY FIRST
  const safeCardiac = cardiacRisk ?? 0;
  const safeGI = giRisk ?? 0;

  const [animatedCardiac, setAnimatedCardiac] = useState(0);
  const [animatedGI, setAnimatedGI] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedCardiac(safeCardiac);
      setAnimatedGI(safeGI);
    }, 100);
    return () => clearTimeout(timeout);
  }, [safeCardiac, safeGI]);

  const radius = 80;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex justify-center items-center">
      <svg width="240" height="240" viewBox="0 0 240 240" className="transform -rotate-90">

        {/* Background */}
        <circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="30"
        />

        {/* Cardiac */}
        <circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="#ef4444"
          strokeWidth="30"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * animatedCardiac) / 100}
          className="transition-all duration-1000 ease-out"
          strokeLinecap="round"
        />

        {/* GI */}
        <circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="#10b981"
          strokeWidth="30"
          strokeDasharray={circumference}
          strokeDashoffset={
            circumference - (circumference * (animatedCardiac + animatedGI)) / 100
          }
          className="transition-all duration-1000 ease-out"
          strokeLinecap="round"
        />

        {/* Center Text */}
        <text
          x="120"
          y="120"
          textAnchor="middle"
          dy=".3em"
          className="text-2xl font-bold fill-gray-700"
          transform="rotate(90 120 120)"
        >
          Risk
        </text>
      </svg>

      {/* Labels */}
      <div className="ml-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span className="text-gray-700">
            Cardiac: {safeCardiac.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
          <span className="text-gray-700">
            GI: {safeGI.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}