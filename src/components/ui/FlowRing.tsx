import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FlowRingProps extends React.SVGProps<SVGSVGElement> {
  progress: number;
  size?: number;
  strokeWidth?: number;
  colorClass?: string;
  clockwise?: boolean;
}

export function FlowRing({
  progress,
  size = 40,
  strokeWidth = 4,
  colorClass = 'text-flow-violet',
  clockwise = true,
  className,
  ...props
}: FlowRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const safeProgress = Math.max(0, Math.min(100, progress));
  const offset = circumference - (safeProgress / 100) * circumference;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn("transform", !clockwise && "scale-x-[-1]", className)}
      style={{ transform: !clockwise ? 'scaleX(-1) rotate(-90deg)' : 'rotate(-90deg)' }}
      {...props}
      data-testid="flow-ring"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        className="text-border fill-none"
        strokeWidth={strokeWidth}
        stroke="currentColor"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        className={cn("fill-none transition-all duration-300 ease-in-out", colorClass)}
        strokeWidth={strokeWidth}
        stroke="currentColor"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}
