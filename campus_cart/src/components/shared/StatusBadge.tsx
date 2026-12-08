import { Badge } from "@/components/ui/badge";

export type ListingStatus = "AVAILABLE" | "RESERVED" | "SOLD" | "REJECTED";

interface StatusBadgeProps {
  status: ListingStatus;
  className?: string;
}

const statusConfig: Record<
  ListingStatus,
  { label: string; variant: "available" | "reserved" | "sold" | "rejected" }
> = {
  AVAILABLE: { label: "Available", variant: "available" },
  RESERVED: { label: "Reserved", variant: "reserved" },
  SOLD: { label: "Sold", variant: "sold" },
  REJECTED: { label: "Rejected", variant: "rejected" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] ?? { label: status, variant: "available" };
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
