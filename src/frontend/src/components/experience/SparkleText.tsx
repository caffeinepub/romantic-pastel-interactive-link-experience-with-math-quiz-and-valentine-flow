import { ReactNode } from 'react';

interface SparkleTextProps {
  children: ReactNode;
  className?: string;
}

export default function SparkleText({ children, className = '' }: SparkleTextProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      <span className="relative z-10 animate-sparkle">{children}</span>
      <span className="absolute inset-0 animate-pulse opacity-50 blur-sm">{children}</span>
    </div>
  );
}
