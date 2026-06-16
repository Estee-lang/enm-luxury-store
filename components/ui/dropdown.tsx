"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {}

interface DropdownTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {}

interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const DropdownContext = React.createContext<{
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}>({
  isOpen: false,
  setIsOpen: () => {},
});

export const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ className, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <DropdownContext.Provider value={{ isOpen, setIsOpen }}>
        <div ref={ref} className={cn("relative inline-block", className)} {...props} />
      </DropdownContext.Provider>
    );
  }
);
Dropdown.displayName = "Dropdown";

export const DropdownTrigger = React.forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const { isOpen, setIsOpen } = React.useContext(DropdownContext);

    return (
      <button
        ref={ref}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-900 rounded-none hover:bg-gray-50 transition-colors",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDown size={16} />
      </button>
    );
  }
);
DropdownTrigger.displayName = "DropdownTrigger";

export const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ className, children, ...props }, ref) => {
    const { isOpen, setIsOpen } = React.useContext(DropdownContext);

    if (!isOpen) return null;

    return (
      <>
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
        <div
          ref={ref}
          className={cn(
            "absolute top-full left-0 mt-2 w-48 bg-white border border-gray-300 rounded-none shadow-lg z-50",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </>
    );
  }
);
DropdownMenu.displayName = "DropdownMenu";

export const DropdownItem = React.forwardRef<HTMLButtonElement, DropdownItemProps>(
  ({ className, ...props }, ref) => {
    const { setIsOpen } = React.useContext(DropdownContext);

    return (
      <button
        ref={ref}
        onClick={(e) => {
          setIsOpen(false);
          props.onClick?.(e);
        }}
        className={cn(
          "w-full text-left px-4 py-2 text-gray-900 hover:bg-gray-100 transition-colors text-sm",
          className
        )}
        {...props}
      />
    );
  }
);
DropdownItem.displayName = "DropdownItem";
