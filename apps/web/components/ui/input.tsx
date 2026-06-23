import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className, label, error, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-heading text-white/70">{label}</label>}
      <input
        className={cn(
          'w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white',
          'placeholder:text-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent',
          'transition-colors duration-200',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
