import React from 'react';

// Adding definition for the global confetti function loaded via CDN
declare global {
  interface Window {
    confetti: (options?: ConfettiOptions) => Promise<null>;
  }
}

export interface ConfettiOptions {
  particleCount?: number;
  angle?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  drift?: number;
  ticks?: number;
  origin?: {
    x?: number;
    y?: number;
  };
  colors?: string[];
  shapes?: string[];
  scalar?: number;
  zIndex?: number;
  disableForReducedMotion?: boolean;
}

export interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  isWarning?: boolean;
}