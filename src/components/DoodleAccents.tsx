import React from 'react';

export const FairyStar: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-5 h-5',
  fill = '#F8DF8C',
}) => (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
    <path
      d="M14 2L16.9 10.1L25 13L16.9 15.9L14 24L11.1 15.9L3 13L11.1 10.1L14 2Z"
      fill={fill}
      stroke="#363B52"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const TinySparkle: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-4 h-4',
  color = '#C9962F',
}) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={className}>
    <path
      d="M9 1.5V16.5M1.5 9H16.5"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const LittleCrown: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-7 h-6',
  fill = '#F8DF8C',
}) => (
  <svg viewBox="0 0 32 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M4 19L3 7L10.5 12L16 4L21.5 12L29 7L28 19H4Z"
      fill={fill}
      stroke="#363B52"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="14.5" r="1.6" fill="#E89CB1" />
  </svg>
);

export const RibbonHeart: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-6 h-6',
  fill = '#F5C4D0',
}) => (
  <svg viewBox="0 0 28 26" fill="none" aria-hidden="true" className={className}>
    <path
      d="M14 23C14 23 3.5 16.4 3.5 9.2C3.5 5.6 6.3 3 9.6 3C11.6 3 13.2 4 14 5.4C14.8 4 16.4 3 18.4 3C21.7 3 24.5 5.6 24.5 9.2C24.5 16.4 14 23 14 23Z"
      fill={fill}
      stroke="#363B52"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const CrescentMoon: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-7 h-7',
  fill = '#FCE89B',
}) => (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
    <path
      d="M20.8 18.7A8.8 8.8 0 0 1 9.3 7.2a8.8 8.8 0 1 0 11.5 11.5Z"
      fill={fill}
      stroke="#363B52"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);
