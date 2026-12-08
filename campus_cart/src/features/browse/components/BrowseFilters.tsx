"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useId, useState } from "react";
import {
  SlidersHorizontal,
  RotateCcw,
  MapPin,
  Navigation,
  Loader2,
  BookOpen,
  Laptop,
  Armchair,
  PenTool,
  Package,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "BOOKS", label: "Books & Textbooks", icon: BookOpen },
  { id: "ELECTRONICS", label: "Electronics & Gadgets", icon: Laptop },
  { id: "FURNITURE", label: "Dorm Furniture", icon: Armchair },
  { id: "STATIONERY", label: "Stationery & Supplies", icon: PenTool },
  { id: "OTHER", label: "Other Goods", icon: Package },
];

const CONDITIONS = [
  { id: "NEW", label: "Brand New" },
  { id: "LIKE_NEW", label: "Like New" },
  { id: "GOOD", label: "Good" },
  { id: "FAIR", label: "Fair" },
  { id: "POOR", label: "Poor" },
];

const LISTING_TYPES = [
  { id: "FOR_SALE", label: "For Sale (Cash)" },
  { id: "FREE", label: "Free / Donation" },
  { id: "EXCHANGE", label: "Exchange / Swap" },
];

interface BrowseFiltersProps {
  className?: string;
  onFilterChange?: () => void;
}

export function BrowseFilters({ className, onFilterChange }: BrowseFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const instanceId = useId();

  // Parse active filters from URL
  const selectedCategories = searchParams.getAll("category");
  const selectedConditions = searchParams.getAll("condition");
  const selectedTypes = searchParams.getAll("type");
  const urlMinPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : 0;
  const urlMaxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : 50000;
  const urlLat = searchParams.get("lat");
  const urlLng = searchParams.get("lng");
  const urlRadius = searchParams.get("radius") || "5";
  const isNearMe = Boolean(urlLat && urlLng);

  const [isLocating, setIsLocating] = useState(false);

  // Local state for smooth slider dragging without cascading effects
  const [localRange, setLocalRange] = useState<[number, number] | null>(null);
  const sliderRange: [number, number] = localRange ?? [urlMinPrice, urlMaxPrice];

  // Update URL helper
  const updateParams = useCallback(
    (newParams: URLSearchParams) => {
      newParams.delete("page"); // Reset page when filters change
      const query = newParams.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
      if (onFilterChange) onFilterChange();
    },
    [pathname, router, onFilterChange]
  );

  // Near Me Geolocation Toggle
  const handleToggleNearMe = () => {
    if (isNearMe) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("lat");
      params.delete("lng");
      params.delete("radius");
      updateParams(params);
      toast.info("Distance filter cleared.");
      return;
    }

    if (typeof window === "undefined" || !navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const params = new URLSearchParams(searchParams.toString());
        params.set("lat", pos.coords.latitude.toFixed(6));
        params.set("lng", pos.coords.longitude.toFixed(6));
        if (!params.get("radius")) {
          params.set("radius", "5");
        }
        updateParams(params);
        toast.success("Showing campus items within 5 km of you!");
      },
      (err) => {
        setIsLocating(false);
        console.warn("Geolocation error:", err);
        toast.error("Location access denied or unavailable. Please enable browser permissions.");
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  };

  const handleSelectRadius = (r: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("radius", String(r));
    updateParams(params);
  };

  // Toggle multi-value array param (category, condition, type)
  const handleToggleParam = (paramName: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.getAll(paramName);

    params.delete(paramName);
    if (current.includes(value)) {
      current.filter((item) => item !== value).forEach((v) => params.append(paramName, v));
    } else {
      [...current, value].forEach((v) => params.append(paramName, v));
    }

    updateParams(params);
  };

  // Commit price range to URL
  const handleApplyPrice = (min: number, max: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (min > 0) {
      params.set("minPrice", String(min));
    } else {
      params.delete("minPrice");
    }

    if (max < 50000) {
      params.set("maxPrice", String(max));
    } else {
      params.delete("maxPrice");
    }

    updateParams(params);
  };

  // Reset all filters
  const handleResetAll = () => {
    const params = new URLSearchParams();
    const q = searchParams.get("q");
    if (q) params.set("q", q);
    router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname);
    if (onFilterChange) onFilterChange();
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedConditions.length +
    selectedTypes.length +
    (urlMinPrice > 0 || urlMaxPrice < 50000 ? 1 : 0) +
    (isNearMe ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  return (
    <div className={className}>
      <div className="flex items-center justify-between pb-3.5 border-b border-border/70">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-tint text-primary">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </div>
          <h3 className="font-bold text-sm tracking-wide uppercase font-heading">Filters</h3>
          {hasActiveFilters && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
              {activeFilterCount}
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-primary-tint hover:text-primary transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="py-4 space-y-5">
        {/* Location / Near Me Filter */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Location Radius
            </Label>
            {isNearMe && (
              <span className="flex h-2 w-2 rounded-full bg-status-available animate-pulse" />
            )}
          </div>

          <Button
            type="button"
            variant={isNearMe ? "default" : "outline"}
            size="sm"
            onClick={handleToggleNearMe}
            disabled={isLocating}
            className="w-full rounded-xl text-xs font-semibold justify-center gap-2"
          >
            {isLocating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Detecting location...
              </>
            ) : isNearMe ? (
              <>
                <Navigation className="h-3.5 w-3.5 fill-current" />
                Near Me (Active)
              </>
            ) : (
              <>
                <MapPin className="h-3.5 w-3.5" />
                Find Near Me
              </>
            )}
          </Button>

          {isNearMe && (
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] text-muted-foreground font-medium">Search Distance:</span>
              <div className="grid grid-cols-4 gap-1.5">
                {[2, 5, 10, 25].map((r) => {
                  const isSelected = Number(urlRadius) === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => handleSelectRadius(r)}
                      className={cn(
                        "text-xs py-1 rounded-lg border font-semibold transition",
                        isSelected
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-muted/30 border-border/70 hover:bg-muted text-muted-foreground"
                      )}
                    >
                      {r} km
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <Separator />

        {/* Category Filter */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Category
            </Label>
            {selectedCategories.length > 0 && (
              <span className="text-[10px] font-semibold text-primary">
                {selectedCategories.length} selected
              </span>
            )}
          </div>
          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => {
              const isChecked = selectedCategories.includes(cat.id);
              const Icon = cat.icon;
              const inputId = `${instanceId}-cat-${cat.id}`;
              return (
                <label
                  key={cat.id}
                  htmlFor={inputId}
                  className={cn(
                    "flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl border text-xs cursor-pointer select-none transition-all",
                    isChecked
                      ? "bg-primary-tint border-primary/35 text-primary font-semibold shadow-xs"
                      : "bg-transparent border-transparent hover:bg-muted/70 hover:border-border/60 text-foreground font-medium"
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Checkbox
                      id={inputId}
                      checked={isChecked}
                      onCheckedChange={() => handleToggleParam("category", cat.id)}
                    />
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5 shrink-0 transition-colors",
                        isChecked ? "text-primary" : "text-muted-foreground"
                      )}
                    />
                    <span className="truncate">{cat.label}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Listing Type Filter */}
        <div className="space-y-2.5">
          <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Listing Type
          </Label>
          <div className="space-y-1.5">
            {LISTING_TYPES.map((type) => {
              const isChecked = selectedTypes.includes(type.id);
              const inputId = `${instanceId}-type-${type.id}`;
              return (
                <label
                  key={type.id}
                  htmlFor={inputId}
                  className={cn(
                    "flex items-center gap-2.5 px-2.5 py-2 rounded-xl border text-xs cursor-pointer select-none transition-all",
                    isChecked
                      ? "bg-primary-tint border-primary/35 text-primary font-semibold shadow-xs"
                      : "bg-transparent border-transparent hover:bg-muted/70 hover:border-border/60 text-foreground font-medium"
                  )}
                >
                  <Checkbox
                    id={inputId}
                    checked={isChecked}
                    onCheckedChange={() => handleToggleParam("type", type.id)}
                  />
                  <span>{type.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Price Range Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Price Range
            </Label>
            <span className="text-xs font-semibold text-primary">
              ₹{sliderRange[0].toLocaleString("en-IN")} – ₹
              {sliderRange[1] >= 50000 ? "50,000+" : sliderRange[1].toLocaleString("en-IN")}
            </span>
          </div>

          <Slider
            min={0}
            max={50000}
            step={250}
            value={sliderRange}
            onValueChange={(val) => setLocalRange([val[0], val[1] ?? 50000])}
            onValueCommit={(val) => {
              handleApplyPrice(val[0], val[1] ?? 50000);
              setLocalRange(null);
            }}
            className="py-2"
          />

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>
              <span className="text-[10px] text-muted-foreground">Min (₹)</span>
              <Input
                type="number"
                min={0}
                max={sliderRange[1]}
                value={sliderRange[0]}
                onChange={(e) => {
                  const val = Math.max(0, Number(e.target.value));
                  setLocalRange([val, sliderRange[1]]);
                }}
                onBlur={() => {
                  handleApplyPrice(sliderRange[0], sliderRange[1]);
                  setLocalRange(null);
                }}
                className="h-8 text-xs rounded-lg"
              />
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground">Max (₹)</span>
              <Input
                type="number"
                min={sliderRange[0]}
                max={50000}
                value={sliderRange[1]}
                onChange={(e) => {
                  const val = Math.min(50000, Number(e.target.value));
                  setLocalRange([sliderRange[0], val]);
                }}
                onBlur={() => {
                  handleApplyPrice(sliderRange[0], sliderRange[1]);
                  setLocalRange(null);
                }}
                className="h-8 text-xs rounded-lg"
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Condition Filter */}
        <div className="space-y-2.5">
          <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Condition
          </Label>
          <div className="flex flex-wrap gap-1.5">
            {CONDITIONS.map((cond) => {
              const isChecked = selectedConditions.includes(cond.id);
              return (
                <button
                  key={cond.id}
                  type="button"
                  onClick={() => handleToggleParam("condition", cond.id)}
                  aria-pressed={isChecked}
                  className={cn(
                    "px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all",
                    isChecked
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                      : "bg-muted/40 border-border/70 text-foreground hover:bg-primary-tint hover:text-primary hover:border-primary/30"
                  )}
                >
                  {cond.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
