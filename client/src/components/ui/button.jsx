import React from 'react';
import { cn } from '../../lib/utils';

const VARIANT_CLASSES = {
  default:
    'bg-zinc-950 text-white hover:bg-zinc-800 shadow-sm focus-visible:ring-zinc-950/30',
  brand:
    'bg-[#1927F4] text-white hover:bg-[#141EC0] shadow-sm focus-visible:ring-[#1927F4]/30',
  cta:
    'bg-[#FF9100] text-white hover:bg-[#E68200] shadow-sm focus-visible:ring-[#FF9100]/30',
  outline:
    'border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 hover:border-zinc-300 focus-visible:ring-zinc-400/30',
  secondary:
    'bg-zinc-100 text-zinc-900 hover:bg-zinc-200/80 focus-visible:ring-zinc-400/30',
  ghost:
    'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:ring-zinc-400/30',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  default: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-6 text-sm rounded-xl gap-2',
  icon: 'h-9 w-9 rounded-lg',
};

export const Button = React.forwardRef(function Button(
  { className, variant = 'default', size = 'default', type = 'button', ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap font-semibold transition-all duration-150 select-none',
        'active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        SIZE_CLASSES[size] || SIZE_CLASSES.default,
        className
      )}
      {...props}
    />
  );
});
