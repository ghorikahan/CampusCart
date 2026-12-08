"use client";

import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, XCircle, ArrowLeftCircle, AlertTriangle } from "lucide-react";
import { type EnquiryStatus } from "@/models/Enquiry";
import { cn } from "@/lib/utils";

interface EnquiryStatusBadgeProps {
  status: EnquiryStatus;
  className?: string;
}

const statusConfig: Record<
  EnquiryStatus,
  {
    label: string;
    variant: "reserved" | "available" | "rejected" | "sold" | "outline";
    icon: typeof Clock;
    classes: string;
  }
> = {
  PENDING: {
    label: "Pending Response",
    variant: "reserved",
    icon: Clock,
    classes: "bg-status-reserved/15 text-status-reserved border-status-reserved/30",
  },
  ACCEPTED: {
    label: "Offer Accepted",
    variant: "available",
    icon: CheckCircle2,
    classes: "bg-status-available/15 text-status-available border-status-available/30",
  },
  REJECTED: {
    label: "Declined",
    variant: "rejected",
    icon: XCircle,
    classes: "bg-status-rejected/15 text-status-rejected border-status-rejected/30",
  },
  WITHDRAWN: {
    label: "Withdrawn",
    variant: "sold",
    icon: ArrowLeftCircle,
    classes: "bg-status-sold/15 text-status-sold border-status-sold/30",
  },
  EXPIRED: {
    label: "Expired",
    variant: "outline",
    icon: AlertTriangle,
    classes: "bg-muted/40 text-muted-foreground border-border/60",
  },
};

export function EnquiryStatusBadge({ status, className }: EnquiryStatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <Badge
      variant={config.variant}
      className={cn("text-xs font-semibold py-0.5 px-2.5 gap-1.5 rounded-lg border", config.classes, className)}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{config.label}</span>
    </Badge>
  );
}
