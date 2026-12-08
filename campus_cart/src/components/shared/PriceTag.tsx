import { Badge } from "@/components/ui/badge";

export type ListingType = "FOR_SALE" | "FREE" | "EXCHANGE";

interface PriceTagProps {
  price: number | null;
  listingType: ListingType;
  className?: string;
}

export function PriceTag({ price, listingType, className }: PriceTagProps) {
  if (listingType === "FREE") {
    return (
      <Badge variant="free" className={`text-xs font-bold ${className ?? ""}`}>
        Free
      </Badge>
    );
  }

  if (listingType === "EXCHANGE") {
    return (
      <Badge variant="exchange" className={`text-xs font-bold ${className ?? ""}`}>
        Exchange
      </Badge>
    );
  }

  // FOR_SALE uses the primary color token (var(--type-sale) mapped to var(--primary))
  return (
    <span className={`text-lg font-bold text-type-sale ${className ?? ""}`}>
      ₹{(price ?? 0).toLocaleString("en-IN")}
    </span>
  );
}
