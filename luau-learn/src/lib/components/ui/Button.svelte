<script lang="ts">
  import { cn } from 'clsx/lite'; // I installed clsx but lite import is safer or just use clsx
  import clsx from 'clsx';
  import { twMerge } from 'tailwind-merge';

  let { 
    children, 
    variant = 'primary', 
    size = 'md', 
    fullWidth = false,
    class: className = '',
    href = undefined,
    onclick = undefined,
    disabled = false,
    ...rest 
  } = $props();

  const baseStyles = "inline-flex items-center justify-center font-bold rounded-xl transition-all active:translate-y-[4px] active:border-b-0 uppercase tracking-widest disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-green border-b-4 border-green-700 text-white hover:bg-green-500",
    secondary: "bg-brand-blue border-b-4 border-blue-600 text-white hover:bg-blue-400",
    danger: "bg-brand-red border-b-4 border-red-700 text-white hover:bg-red-500",
    yellow: "bg-brand-yellow border-b-4 border-yellow-600 text-brand-dark hover:bg-yellow-300",
    outline: "bg-transparent border-2 border-brand-subtext text-brand-subtext hover:bg-brand-card active:border-b-2",
    ghost: "bg-transparent border-none text-brand-subtext hover:bg-brand-card active:translate-y-0"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm border-b-[3px]",
    md: "px-6 py-3 text-base border-b-4",
    lg: "px-8 py-4 text-lg border-b-[5px]"
  };

  const widthClass = fullWidth ? "w-full" : "";
  
  function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
  }
</script>

{#if href}
  <a 
    {href} 
    class={cn(baseStyles, variants[variant], sizes[size], widthClass, className)}
    {...rest}
  >
    {@render children()}
  </a>
{:else}
  <button 
    class={cn(baseStyles, variants[variant], sizes[size], widthClass, className)}
    {onclick}
    {disabled}
    {...rest}
  >
    {@render children()}
  </button>
{/if}
