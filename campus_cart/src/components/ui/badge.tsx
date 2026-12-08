import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "text-foreground border-border",
        accent:
          "border-transparent bg-accent text-accent-foreground shadow-sm hover:bg-accent/90",

        /* Semantic status variants mapped to tokens */
        available:
          "border-status-available/30 bg-status-available/15 text-status-available font-semibold",
        reserved:
          "border-status-reserved/30 bg-status-reserved/15 text-status-reserved font-semibold",
        sold:
          "border-status-sold/30 bg-status-sold/15 text-status-sold font-semibold",
        rejected:
          "border-status-rejected/30 bg-status-rejected/15 text-status-rejected font-semibold",

        /* Semantic listing type variants mapped to tokens */
        sale:
          "border-type-sale/30 bg-type-sale/15 text-type-sale font-semibold",
        free:
          "border-type-free/30 bg-type-free/15 text-type-free font-semibold",
        exchange:
          "border-type-exchange/30 bg-type-exchange/15 text-type-exchange font-semibold",

        /* Backward compatibility aliases */
        success:
          "border-status-available/30 bg-status-available/15 text-status-available font-semibold",
        warning:
          "border-status-reserved/30 bg-status-reserved/15 text-status-reserved font-semibold",
        indigo:
          "border-type-exchange/30 bg-type-exchange/15 text-type-exchange font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
