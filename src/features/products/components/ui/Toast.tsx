"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  onRetry?: () => void;
  onClose: () => void;
}

export default function Toast({ message, onRetry, onClose }: ToastProps) {
  useEffect(() => {
    if (onRetry) return;

    const timeout = setTimeout(onClose, 4000);

    return () => clearTimeout(timeout);
  }, [onRetry, onClose]);

  return (
    <div
      role="alert"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-lg"
    >
      <p className="text-sm text-gray-800">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          Retry
        </button>
      )}

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="text-gray-500 hover:text-gray-800"
      >
        ×
      </button>
    </div>
  );
}
