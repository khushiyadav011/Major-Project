import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-primary text-white hover:bg-opacity-90 focus:ring-primary",
        secondary: "bg-secondary text-white hover:bg-opacity-90 focus:ring-secondary",
        outline: "border border-gray-300 bg-transparent hover:bg-gray-50 text-dark",
        ghost: "bg-transparent hover:bg-gray-100 text-dark",
    };

    const sizes = {
        sm: "h-9 px-4 text-sm",
        md: "h-10 px-6 py-2",
        lg: "h-12 px-8 text-lg",
    };

    return (
        <button
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
