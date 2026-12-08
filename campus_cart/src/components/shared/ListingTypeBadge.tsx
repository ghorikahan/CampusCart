import { Badge } from "@/components/ui/badge";

export type ListingType = "FOR_SALE" | "FREE" | "EXCHANGE";

interface ListingTypeBadgeProps {
  type: ListingType;
  className?: string;
}

const typeConfig: Record<
  ListingType,
  { label: string; variant: "sale" | "free" | "exchange" }
> = {
  FOR_SALE: { label: "For Sale", variant: "sale" },
  FREE: { label: "Free", variant: "free" },
  EXCHANGE: { label: "Exchange", variant: "exchange" },
};

export function ListingTypeBadge({ type, className }: ListingTypeBadgeProps) {
  const config = typeConfig[type] ?? { label: type, variant: "sale" };
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
