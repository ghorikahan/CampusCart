"use client";

import { useEffect } from "react";
import { recordListingViewAction } from "@/server/listings/actions";

export function ViewTracker({ listingId }: { listingId: string }) {
  useEffect(() => {
    if (listingId) {
      recordListingViewAction(listingId).catch(() => {});
    }
  }, [listingId]);

  return null;
}
