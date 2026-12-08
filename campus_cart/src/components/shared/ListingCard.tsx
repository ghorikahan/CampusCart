"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { MapPin, Clock, Navigation } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { PriceTag } from "@/components/shared/PriceTag";
import { SellerChip } from "@/components/shared/SellerChip";
import { FavoriteButton } from "@/components/shared/FavoriteButton";
import { DEFAULT_BLUR_DATA_URL } from "@/lib/images";
import { cn } from "@/lib/utils";

export type ListingCardData = {
  id: string;
  title: string;
  price: number | null;
  category: "BOOKS" | "ELECTRONICS" | "FURNITURE" | "STATIONERY" | "OTHER";
  condition: "NEW" | "LIKE_NEW" | "GOOD" | "FAIR" | "POOR";
  listingType: "FOR_SALE" | "FREE" | "EXCHANGE";
  status: "AVAILABLE" | "RESERVED" | "SOLD";
  isActive?: boolean;
  images: Array<{ url: string; publicId?: string; width?: number; height?: number }>;
  seller: {
    name: string;
    image?: string | null;
    university?: string | null;
    city?: string | null;
  };
  createdAt: string | Date;
  locationText?: string;
  distance?: number | null;
};

interface ListingCardProps {
  listing: ListingCardData;
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void | Promise<void>;
  className?: string;
}

const conditionMap: Record<
  ListingCardData["condition"],
  { label: string; variant: "success" | "indigo" | "secondary" | "warning" | "destructive" }
> = {
  NEW: { label: "Brand New", variant: "success" },
  LIKE_NEW: { label: "Like New", variant: "indigo" },
  GOOD: { label: "Good", variant: "secondary" },
  FAIR: { label: "Fair", variant: "warning" },
  POOR: { label: "Poor", variant: "destructive" },
};

export function ListingCard({
  listing,
  isFavorite: initialFavorite = false,
  onFavoriteToggle,
  className,
}: ListingCardProps) {
  const [imageError, setImageError] = useState(false);

  const primaryImage = listing.images?.[0]?.url;
  const isAvailable = listing.status === "AVAILABLE";
  const conditionInfo = conditionMap[listing.condition] || {
    label: listing.condition,
    variant: "secondary" as const,
  };

  const timeAgo = formatDistanceToNow(new Date(listing.createdAt), {
    addSuffix: true,
  });


  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card card-hover transition-all duration-200",
        className
      )}
    >
      <Link href={`/listings/${listing.id}`} className="flex flex-col flex-1">
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted/50">
          {primaryImage && !imageError ? (
            <Image
              src={primaryImage}
              alt={listing.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              placeholder="blur"
              blurDataURL={DEFAULT_BLUR_DATA_URL}
              className={cn(
                "object-cover transition-transform duration-300 group-hover:scale-105 pointer-events-none",
                !isAvailable && "grayscale-[40%] opacity-90"
              )}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted/40 text-muted-foreground text-xs font-medium">
              No Image
            </div>
          )}

          {/* Status Ribbon if Sold or Reserved */}
          {listing.status === "SOLD" && (
            <div className="status-ribbon bg-status-sold text-white shadow-sm">
              SOLD
            </div>
          )}
          {listing.status === "RESERVED" && (
            <div className="status-ribbon bg-status-reserved text-white shadow-sm">
              RESERVED
            </div>
          )}

          {/* Category & Condition Badges overlay bottom */}
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
            <Badge
              variant={conditionInfo.variant}
              className="text-[10px] px-2 py-0.5 bg-background/90 backdrop-blur-sm shadow-xs"
            >
              {conditionInfo.label}
            </Badge>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-4 justify-between gap-3">
          <div>
            {/* Price & Listing Type */}
            <div className="flex items-center justify-between mb-1.5">
              <PriceTag price={listing.price} listingType={listing.listingType} />
              <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                {listing.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="line-clamp-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
              {listing.title}
            </h3>
          </div>

          {/* Location, Distance & Time Ago metadata */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            <div className="flex items-center justify-between gap-1.5 text-[11px] text-muted-foreground">
              {listing.locationText ? (
                <div className="flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{listing.locationText}</span>
                </div>
              ) : (
                <span />
              )}

              {listing.distance !== undefined && listing.distance !== null && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md shrink-0">
                  <Navigation className="h-2.5 w-2.5" />
                  {listing.distance < 1000
                    ? `${Math.round(listing.distance)} m`
                    : `${(listing.distance / 1000).toFixed(1)} km`}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <SellerChip
                name={listing.seller.name}
                image={listing.seller.image}
                university={listing.seller.university}
              />
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                <Clock className="h-3 w-3" />
                <span>{timeAgo}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Floating Favorite Heart Button at top-right corner rendered AFTER Link */}
      <FavoriteButton
        listingId={listing.id}
        initialIsFavorite={initialFavorite}
        onToggle={onFavoriteToggle ? () => onFavoriteToggle(listing.id) : undefined}
        className="z-30 pointer-events-auto"
      />
    </div>
  );
}