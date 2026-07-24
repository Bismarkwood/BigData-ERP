import React from "react";

/**
 * A sleek, reusable error message component.
 *
 * Looks great in both light and dark mode, uses the same
 * colour palette as the rest of the app (rose‑600 for alerts).
 *
 * @param message The error text to display.
 */
export default function ErrorMessage({ message }: { message: string }) {
  return (
    <p className="mt-1 text-[10px] text-rose-600 font-medium animate-fade-in">
      {message}
    </p>
  );
}
