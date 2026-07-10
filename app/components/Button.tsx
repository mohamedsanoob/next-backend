'use client'

import { useTransition } from "react";

interface ButtonProps {
    children: string;
    action: () => void | Promise<void>;
    className?: string; // Add optional className support for TypeScript
}

const Button = ({ children, action, className }: ButtonProps) => {
    const [isPending, startTransition] = useTransition();

    const handleClick = () => {
        startTransition(async () => {
            await action();
        });
    };

    return (
        <button 
            onClick={handleClick} 
            disabled={isPending}
            // Uses your custom styling overrides if provided; otherwise falls back to a clean default
            className={className || "bg-blue-500 text-white p-2 rounded-md font-medium disabled:opacity-50"}
        >
            {isPending ? (
                <div className="flex items-center justify-center gap-2">
                    <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                </div>
            ) : (
                children // Dynamic title support instead of hardcoded "delete"
            )}
        </button>
    );
};

export default Button;