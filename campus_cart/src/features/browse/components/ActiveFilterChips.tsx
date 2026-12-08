"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { X, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const labels: Record<string, string> = {
  BOOKS: "Books",
  ELECTRONICS: "Electronics",
  FURNITURE: "Furniture",
  STATIONERY: "Stationery",
  OTHER: "Other",
  NEW: "Brand New",
  LIKE_NEW: "Like New",
  GOOD: "Good",
  FAIR: "Fair",
  POOR: "Poor",
  FOR_SALE: "For Sale",
  FREE: "Free",
  EXCHANGE: "Exchange",
};

export function ActiveFilterChips() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categories = searchParams.getAll("category");
  const conditions = searchParams.getAll("condition");
  const types = searchParams.getAll("type");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const q = searchParams.get("q");
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const radius = searchParams.get("radius") || "5";

  const removeLocation = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("lat");
    params.delete("lng");
    params.delete("radius");
    params.delete("page");
    router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
  };

  const removeParamValue = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.getAll(key);
    params.delete(key);
    current.filter((v) => v !== value).forEach((v) => params.append(key, v));
    params.delete("page");
    router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
  };

  const removePrice = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("minPrice");
    params.delete("maxPrice");
    params.delete("page");
    router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname, { scroll: false });
  };

  const clearAll = () => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname);
  };

  const hasFilters =
    categories.length > 0 ||
    conditions.length > 0 ||
    types.length > 0 ||
    Boolean(minPrice) ||
    Boolean(maxPrice) ||
    Boolean(lat && lng);

  if (!hasFilters) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/70 bg-card/70 px-3.5 py-2.5">
      <span className="text-xs text-muted-foreground font-semibold mr-0.5">Active:</span>

      {lat && lng && (
        <Badge
          variant="available"
          className="gap-1.5 pr-1.5 py-1 text-xs rounded-full cursor-pointer transition-colors"
          onClick={removeLocation}
        >
          <MapPin className="h-3 w-3" />
          <span>Within {radius} km</span>
          <X className="h-3 w-3 opacity-75 hover:opacity-100" />
        </Badge>
      )}

      {categories.map((cat) => (
        <Badge
          key={`cat-${cat}`}
          variant="secondary"
          className="gap-1.5 pr-1.5 py-1 text-xs rounded-full cursor-pointer border border-primary/25 bg-primary-tint text-primary hover:bg-primary/15 transition-colors"
          onClick={() => removeParamValue("category", cat)}
        >
          <span>{labels[cat] || cat}</span>
          <X className="h-3 w-3 opacity-75 hover:opacity-100" />
        </Badge>
      ))}

      {types.map((type) => (
        <Badge
          key={`type-${type}`}
          variant="secondary"
          className="gap-1.5 pr-1.5 py-1 text-xs rounded-full cursor-pointer border border-border bg-muted text-foreground hover:bg-muted/70 transition-colors"
          onClick={() => removeParamValue("type", type)}
        >
          <span>{labels[type] || type}</span>
          <X className="h-3 w-3 opacity-75 hover:opacity-100" />
        </Badge>
      ))}

      {conditions.map((cond) => (
        <Badge
          key={`cond-${cond}`}
          variant="secondary"
          className="gap-1.5 pr-1.5 py-1 text-xs rounded-full cursor-pointer border border-border bg-muted text-foreground hover:bg-muted/70 transition-colors"
          onClick={() => removeParamValue("condition", cond)}
        >
          <span>{labels[cond] || cond}</span>
          <X className="h-3 w-3 opacity-75 hover:opacity-100" />
        </Badge>
      ))}

      {(minPrice || maxPrice) && (
        <Badge
          variant="secondary"
          className="gap-1.5 pr-1.5 py-1 text-xs rounded-full cursor-pointer border border-border bg-muted text-foreground hover:bg-muted/70 transition-colors"
          onClick={removePrice}
        >
          <span>
            ₹{minPrice ? Number(minPrice).toLocaleString("en-IN") : "0"} – ₹
            {maxPrice ? Number(maxPrice).toLocaleString("en-IN") : "50,000+"}
          </span>
          <X className="h-3 w-3 opacity-75 hover:opacity-100" />
        </Badge>
      )}

      <button
        type="button"
        onClick={clearAll}
        className="ml-auto sm:ml-1 rounded-full px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary-tint transition-colors"
      >
        Clear all
      </button>
    </div>
  );
}
