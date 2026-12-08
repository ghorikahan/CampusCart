"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  BookOpen,
  Laptop,
  Armchair,
  PenTool,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";

const QUICK_CATEGORIES = [
  { id: "ALL", label: "All Items", icon: LayoutGrid },
  { id: "BOOKS", label: "Books", icon: BookOpen },
  { id: "ELECTRONICS", label: "Electronics", icon: Laptop },
  { id: "FURNITURE", label: "Furniture", icon: Armchair },
  { id: "STATIONERY", label: "Stationery", icon: PenTool },
  { id: "OTHER", label: "Other", icon: Package },
] as const;

export function CategoryQuickBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedCategories = searchParams.getAll("category");
  const isAll = selectedCategories.length === 0;

  const handleSelect = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");

    if (id === "ALL") {
      params.delete("category");
    } else {
      const current = params.getAll("category");
      params.delete("category");
      if (current.length === 1 && current[0] === id) {
        // Clicking the only active quick pill clears back to All
      } else {
        params.append("category", id);
      }
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
    >
      {QUICK_CATEGORIES.map(({ id, label, icon: Icon }) => {
        const active = id === "ALL" ? isAll : selectedCategories.includes(id);

        return (
          <button
            key={id}
            type="button"
            onClick={() => handleSelect(id)}
            aria-pressed={active}
            className={cn(
              "inline-flex items-center gap-2 shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
              active
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-foreground border-border/80 hover:bg-primary-tint hover:text-primary hover:border-primary/35"
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
