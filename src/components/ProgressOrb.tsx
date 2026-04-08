import { motion } from 'motion/react';

interface ProgressOrbProps {
  percentage: number;
  label: string;
  subLabel?: string;
  size?: 'md' | 'lg';
}

export default function ProgressOrb({ percentage, label, subLabel, size = 'md' }: ProgressOrbProps) {
  const radius = size === 'lg' ? 116 : 80;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const containerSize = size === 'lg' ? 'w-64 h-64' : 'w-48 h-48';
  const fontSize = size === 'lg' ? 'text-5xl' : 'text-4xl';

  return (
    <div className={`relative group cursor-pointer ${containerSize} rounded-full flex items-center justify-center orb-glow transition-transform duration-500 hover:scale-105`}>
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <circle
          className="text-surface-container-highest"
          strokeWidth={stroke}
          fill="transparent"
          r={normalizedRadius}
          cx="50%"
          cy="50%"
        />
        <motion.circle
          className="text-primary"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
          fill="transparent"
          r={normalizedRadius}
          cx="50%"
          cy="50%"
        />
      </svg>
      <div className="text-center z-10">
        <span className={`block font-extrabold text-on-surface font-manrope ${fontSize}`}>
          {label}
        </span>
        {subLabel && (
          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
            {subLabel}
          </span>
        )}
      </div>
    </div>
  );
}
