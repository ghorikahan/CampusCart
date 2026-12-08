"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    const innerRef = React.useRef<HTMLInputElement | null>(null);

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    React.useEffect(() => {
      const el = innerRef.current;
      if (!el || type !== "number") return;

      // Prevent mouse/trackpad scroll from accidentally incrementing/decrementing numeric inputs
      const handleNativeWheel = (e: WheelEvent) => {
        if (document.activeElement === el) {
          e.preventDefault();
          el.blur();
        }
      };

      el.addEventListener("wheel", handleNativeWheel, { passive: false });
      return () => {
        el.removeEventListener("wheel", handleNativeWheel);
      };
    }, [type]);

    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          type === "number" &&
            "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
          className
        )}
        ref={setRefs}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
