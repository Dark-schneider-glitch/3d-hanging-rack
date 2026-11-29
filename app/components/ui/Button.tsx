"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:ring-2 focus:ring-accent-gold focus:ring-offset-2 focus:ring-offset-brand-50 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-brand-900 text-brand-50 hover:bg-brand-800 active:bg-brand-900/90",
      secondary: "bg-white text-brand-900 border border-brand-200 hover:border-brand-300 hover:bg-brand-50 active:bg-brand-100",
      ghost: "bg-transparent text-brand-700 hover:bg-brand-100 hover:text-brand-900 active:bg-brand-200",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm gap-1.5",
      md: "px-5 py-2.5 text-base gap-2",
      lg: "px-7 py-3.5 text-lg gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";