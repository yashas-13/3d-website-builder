import React from 'react';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'group inline-flex items-center gap-2 rounded-pill font-heading transition-all duration-300',
        variant === 'primary' && 'bg-accent text-black hover:bg-accent-dark',
        variant === 'secondary' && 'bg-white text-black hover:bg-white/90',
        variant === 'ghost' && 'text-white hover:text-white/70 bg-transparent',
        variant === 'link' && 'text-white bg-transparent hover:opacity-70',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2.5 text-base',
        size === 'lg' && 'px-6 py-3 text-lg',
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showArrow && (
        <span className="flex items-center justify-center w-[35px] h-[35px] rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      )}
    </button>
  );
}
