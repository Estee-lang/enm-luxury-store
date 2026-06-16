"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Button } from "./button";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
}

export const Dialog = ({ open, onClose, title, children }: DialogProps) => {
  const root = typeof window !== "undefined" ? document.body : null;
  if (!open || !root) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl mx-4">
        <div className="bg-white rounded-none p-6 shadow-lg">
          {title && <h3 className="text-xl font-semibold mb-4">{title}</h3>}
          <div className="mb-4">{children}</div>
          <div className="flex justify-end">
            <Button variant="ghost" onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>,
    root
  );
};

export default Dialog;
