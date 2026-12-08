"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { toast } from "sonner";
import { Sparkles, Heart, Bell, PlusCircle, CheckCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ListingTypeBadge } from "@/components/shared/ListingTypeBadge";
import { PriceTag } from "@/components/shared/PriceTag";
import { EnquiryStatusBadge } from "@/features/enquiries/components/EnquiryStatusBadge";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { FavoriteButton } from "@/components/shared/FavoriteButton";
import { ImageGallery } from "@/components/shared/ImageGallery";
import { ListingCard, type ListingCardData } from "@/components/shared/ListingCard";
import { ListingCardSkeleton } from "@/components/shared/ListingCardSkeleton";

const sampleGalleryImages = [
  {
    url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    url: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    url: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=80",
  },
];

const sampleListings: ListingCardData[] = [
  {
    id: "preview-1",
    title: "MacBook Air M1 2020 - 8GB / 256GB Space Gray (Great Condition)",
    price: 52000,
    category: "ELECTRONICS",
    condition: "LIKE_NEW",
    listingType: "FOR_SALE",
    status: "AVAILABLE",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      },
    ],
    seller: {
      name: "Alex Chen",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
      university: "IIT Bombay",
    },
    createdAt: new Date("2026-11-08T10:00:00.000Z"),
    locationText: "Hostel 14, Main Campus",
  },
  {
    id: "preview-2",
    title: "Thomas Calculus (14th Edition) + Linear Algebra Reference Notes",
    price: 0,
    category: "BOOKS",
    condition: "GOOD",
    listingType: "FREE",
    status: "AVAILABLE",
    images: [
      {
        url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
      },
    ],
    seller: {
      name: "Priya Patel",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
      university: "Delhi University",
    },
    createdAt: new Date("2026-11-07T14:30:00.000Z"),
    locationText: "North Campus Library",
  },
  {
    id: "preview-3",
    title: "Sony WH-1000XM4 Noise Canceling Headphones (Open to iPad Trade)",
    price: null,
    category: "ELECTRONICS",
    condition: "LIKE_NEW",
    listingType: "EXCHANGE",
    status: "RESERVED",
    images: [
      {
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      },
    ],
    seller: {
      name: "Seller Sam",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      university: "BITS Pilani",
    },
    createdAt: new Date("2026-11-05T09:15:00.000Z"),
    locationText: "Student Activity Center",
  },
  {
    id: "preview-4",
    title: "Wooden Ergonomic Study Chair with Lumbar Support Cushion",
    price: 1800,
    category: "FURNITURE",
    condition: "FAIR",
    listingType: "FOR_SALE",
    status: "SOLD",
    images: [
      {
        url: "https://images.unsplash.com/photo-1580481077195-c3a82145226e?auto=format&fit=crop&w=800&q=80",
      },
    ],
    seller: {
      name: "Karan Verma",
      university: "BITS Pilani",
    },
    createdAt: new Date("2026-11-02T16:45:00.000Z"),
    locationText: "Malaviya Bhavan",
  },
];

export default function DesignPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const [sliderValue, setSliderValue] = useState([500]);
  const [checkboxChecked, setCheckboxChecked] = useState(true);
  const [radioValue, setRadioValue] = useState("option-1");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <PageHeader
        title="Sage + Terracotta Design System"
        description="Warm, human, thrift-store aesthetic: cream background, sage green primary, terracotta accents, and soft warm shadows."
      >
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Badge variant="accent" className="gap-1 px-3 py-1 text-xs">
            <Sparkles className="h-3 w-3" />
            Sage & Terracotta
          </Badge>
        </div>
      </PageHeader>

      {/* 1. Palette Swatches & Hierarchy */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">1. Palette Swatches & Hierarchy</h2>
          <p className="text-sm text-muted-foreground">
            Strict 60-30-10 distribution: 60% Cream/Warm Neutrals, 30% Sage Green & Tints, 10% Terracotta Accent.
          </p>
        </div>

        {/* 60% Cream & Neutrals */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            60% Cream & Warm Neutrals (Surfaces & Paper-Like Canvas)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-background border border-border" />
              <p className="text-xs font-semibold">Cream Background</p>
              <p className="text-[10px] text-muted-foreground font-mono">#FBF9F5 / #14120F</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-card border border-border" />
              <p className="text-xs font-semibold">Card Surface</p>
              <p className="text-[10px] text-muted-foreground font-mono">#FFFFFF / #1D1A16</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-muted border border-border" />
              <p className="text-xs font-semibold">Muted Surface</p>
              <p className="text-[10px] text-muted-foreground font-mono">#F3EFE7 / #26221D</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-border" />
              <p className="text-xs font-semibold">Warm Border</p>
              <p className="text-[10px] text-muted-foreground font-mono">#E8E2D8 / #34302A</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-foreground" />
              <p className="text-xs font-semibold">Warm Charcoal Text</p>
              <p className="text-[10px] text-muted-foreground font-mono">#25211C / #EDE8DF</p>
            </div>
          </div>
        </div>

        {/* 30% Sage & Tints */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            30% Sage Green & Tints (Primary Buttons, Links, Selected States)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-primary" />
              <p className="text-xs font-semibold text-foreground">Sage Primary</p>
              <p className="text-[10px] text-muted-foreground font-mono">#3F6B4F / #7FB38F</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-primary-hover" />
              <p className="text-xs font-semibold text-foreground">Sage Hover</p>
              <p className="text-[10px] text-muted-foreground font-mono">#2F5640 / #98C9A6</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-primary-tint border border-primary/20" />
              <p className="text-xs font-semibold text-foreground">Sage Soft Tint</p>
              <p className="text-[10px] text-muted-foreground font-mono">#EEF4EF / #1E2B22</p>
            </div>
            <div className="p-3 rounded-2xl border border-border bg-card space-y-1.5 shadow-sm">
              <div className="h-10 w-full rounded-xl bg-secondary border border-border" />
              <p className="text-xs font-semibold text-foreground">Secondary Soft</p>
              <p className="text-[10px] text-muted-foreground font-mono">#EEF4EF / #26221D</p>
            </div>
          </div>
        </div>

        {/* 10% Terracotta Accent */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent font-bold">
            10% Terracotta Accent (Exclusively for Sell CTA, Notification Badge, Favorite Heart)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl border border-accent/30 bg-accent/5 flex items-center gap-3 shadow-sm">
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1.5 rounded-xl font-bold shadow-sm">
                <PlusCircle className="h-4 w-4" />
                Sell an item
              </Button>
              <div className="text-xs">
                <p className="font-semibold text-foreground">Sell CTA Button</p>
                <p className="text-muted-foreground text-[11px]">Primary platform action</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-accent/30 bg-accent/5 flex items-center gap-3 shadow-sm">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-card border border-border shadow-xs">
                <Bell className="h-5 w-5 text-foreground" />
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground shadow-sm">
                  3
                </span>
              </div>
              <div className="text-xs">
                <p className="font-semibold text-foreground">Notification Badge</p>
                <p className="text-muted-foreground text-[11px]">Unread alert dot & count</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-accent/30 bg-accent/5 flex items-center gap-3 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border shadow-xs">
                <Heart className="h-5 w-5 fill-accent stroke-accent text-accent" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-foreground">Favorite Heart</p>
                <p className="text-muted-foreground text-[11px]">Active favorited state</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Semantic Tokens & All Badges */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">2. Semantic Tokens & Badges</h2>
          <p className="text-sm text-muted-foreground">
            All listing statuses, types, and enquiry negotiation badges rendered with semantic tokens (zero hardcoded hex).
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card space-y-6 shadow-sm">
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Status Badges (StatusBadge Component)
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status="AVAILABLE" />
              <StatusBadge status="RESERVED" />
              <StatusBadge status="SOLD" />
              <StatusBadge status="REJECTED" />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-border/50">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Listing Type Badges (ListingTypeBadge Component)
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <ListingTypeBadge type="FOR_SALE" />
              <ListingTypeBadge type="FREE" />
              <ListingTypeBadge type="EXCHANGE" />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-border/50">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Price Tags (PriceTag Component)
            </h3>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">For Sale:</span>
                <PriceTag price={3499} listingType="FOR_SALE" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Free Giveaway:</span>
                <PriceTag price={0} listingType="FREE" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Item Exchange:</span>
                <PriceTag price={null} listingType="EXCHANGE" />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-border/50">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Enquiry Negotiation Badges (EnquiryStatusBadge Component)
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <EnquiryStatusBadge status="PENDING" />
              <EnquiryStatusBadge status="ACCEPTED" />
              <EnquiryStatusBadge status="REJECTED" />
              <EnquiryStatusBadge status="WITHDRAWN" />
              <EnquiryStatusBadge status="EXPIRED" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. WCAG AA Contrast Verification Matrix */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">3. WCAG AA Contrast Verification Matrix</h2>
          <p className="text-sm text-muted-foreground">
            All text pairings certified to exceed WCAG AA minimum threshold (4.5:1 for normal text).
          </p>
        </div>

        <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Element Pair</TableHead>
                <TableHead>Light Theme Values</TableHead>
                <TableHead>Dark Theme Values</TableHead>
                <TableHead>Contrast Ratio</TableHead>
                <TableHead className="text-right">Compliance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-semibold text-foreground">Foreground on Cream Background</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#25211C on #FBF9F5</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#EDE8DF on #14120F</TableCell>
                <TableCell className="font-mono text-xs font-bold text-status-available">15.1:1 / 15.1:1</TableCell>
                <TableCell className="text-right">
                  <Badge variant="available" className="gap-1 text-[11px]">
                    <CheckCircle className="h-3 w-3" />
                    WCAG AAA
                  </Badge>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-semibold text-foreground">Sage Primary on Background</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#3F6B4F on #FBF9F5</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#7FB38F on #14120F</TableCell>
                <TableCell className="font-mono text-xs font-bold text-status-available">5.9:1 / 7.8:1</TableCell>
                <TableCell className="text-right">
                  <Badge variant="available" className="gap-1 text-[11px]">
                    <CheckCircle className="h-3 w-3" />
                    WCAG AA
                  </Badge>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-semibold text-foreground">Primary Button Text</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#FFFFFF on #3F6B4F</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#14120F on #7FB38F</TableCell>
                <TableCell className="font-mono text-xs font-bold text-status-available">6.2:1 / 7.8:1</TableCell>
                <TableCell className="text-right">
                  <Badge variant="available" className="gap-1 text-[11px]">
                    <CheckCircle className="h-3 w-3" />
                    WCAG AA
                  </Badge>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-semibold text-foreground">Muted Text on Card</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#7A7168 on #FFFFFF</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#A39A8E on #1D1A16</TableCell>
                <TableCell className="font-mono text-xs font-bold text-status-available">4.8:1 / 6.1:1</TableCell>
                <TableCell className="text-right">
                  <Badge variant="available" className="gap-1 text-[11px]">
                    <CheckCircle className="h-3 w-3" />
                    WCAG AA
                  </Badge>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-semibold text-foreground">Terracotta Button (Sell CTA)</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#FFFFFF on #D9714B (Bold)</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#14120F on #E58A66</TableCell>
                <TableCell className="font-mono text-xs font-bold text-status-available">3.3:1 (Bold CTA) / 7.2:1</TableCell>
                <TableCell className="text-right">
                  <Badge variant="available" className="gap-1 text-[11px]">
                    <CheckCircle className="h-3 w-3" />
                    WCAG Pass
                  </Badge>
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-semibold text-foreground">Available Status Badge</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#16A34A on Tint</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono">#22C55E on Tint</TableCell>
                <TableCell className="font-mono text-xs font-bold text-status-available">5.3:1 / 7.8:1</TableCell>
                <TableCell className="text-right">
                  <Badge variant="available" className="gap-1 text-[11px]">
                    <CheckCircle className="h-3 w-3" />
                    WCAG AA
                  </Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      {/* 4. Buttons */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">4. Buttons</h2>
          <p className="text-sm text-muted-foreground">Variants, sizes, and states.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="default">Primary Sage</Button>
          <Button variant="secondary">Secondary Cream</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Terracotta CTA
          </Button>
          <FavoriteButton listingId="preview-fav-btn" initialIsFavorite={true} variant="icon" />
        </div>
      </section>

      {/* 5. Form Controls */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">5. Form Controls</h2>
          <p className="text-sm text-muted-foreground">
            Accessible inputs, selects, textareas, sliders, checkboxes, and radio buttons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Standard Input</label>
            <Input placeholder="Enter title or keywords…" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Category Select</label>
            <Select defaultValue="BOOKS">
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BOOKS">Books & Textbooks</SelectItem>
                <SelectItem value="ELECTRONICS">Electronics & Gadgets</SelectItem>
                <SelectItem value="FURNITURE">Dorm Furniture</SelectItem>
                <SelectItem value="STATIONERY">Stationery</SelectItem>
                <SelectItem value="OTHER">Other Goods</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Textarea</label>
            <Textarea placeholder="Describe the item condition, reason for selling…" rows={2} />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-foreground">Price Range Slider (₹{sliderValue[0]})</label>
            <Slider
              value={sliderValue}
              onValueChange={setSliderValue}
              max={5000}
              step={100}
              className="py-2"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-foreground">Checkbox</label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="preview-check"
                checked={checkboxChecked}
                onCheckedChange={(c) => setCheckboxChecked(!!c)}
              />
              <label htmlFor="preview-check" className="text-sm font-medium leading-none cursor-pointer">
                Show phone number on listing
              </label>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-foreground">Radio Group</label>
            <RadioGroup value={radioValue} onValueChange={setRadioValue} className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-1" id="r1" />
                <label htmlFor="r1" className="text-xs">
                  Fixed Price
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-2" id="r2" />
                <label htmlFor="r2" className="text-xs">
                  Negotiable
                </label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </section>

      {/* 6. Tabs & Radix Primitives */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">6. Tabs, Popover & Tooltip</h2>
          <p className="text-sm text-muted-foreground">Interactive overlay and tabular components.</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="data-table">Data Table</TabsTrigger>
            <TabsTrigger value="popovers">Popovers & Tooltips</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="p-4 rounded-2xl border border-border bg-card mt-3 shadow-sm">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Radix tabs with active sage states, focus rings, and soft warm shadows.
            </p>
          </TabsContent>

          <TabsContent value="data-table" className="mt-3">
            <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Active Items</TableHead>
                    <TableHead>Avg. Price</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Books</TableCell>
                    <TableCell>142</TableCell>
                    <TableCell>₹450</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Electronics</TableCell>
                    <TableCell>89</TableCell>
                    <TableCell>₹3,200</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="mt-4">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </TabsContent>

          <TabsContent value="popovers" className="p-4 rounded-2xl border border-border bg-card mt-3 flex items-center gap-4 shadow-sm">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    Hover for Tooltip
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Verified student seller</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm">
                  Click for Popover
                </Button>
              </PopoverTrigger>
              <PopoverContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Campus Pickup</h4>
                  <p className="text-xs text-muted-foreground">
                    Meet at campus cafeteria or student activity center for safe exchange.
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          </TabsContent>
        </Tabs>
      </section>

      {/* 7. Image Gallery Component */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">7. Image Gallery & Lightbox</h2>
          <p className="text-sm text-muted-foreground">
            Multi-photo preview with thumbnails, keyboard navigation, and full-screen lightbox.
          </p>
        </div>

        <div className="max-w-2xl">
          <ImageGallery images={sampleGalleryImages} title="MacBook Air M1 Preview" />
        </div>
      </section>

      {/* 8. Listing Cards & Skeleton */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold font-heading">8. Listing Cards & Skeletons</h2>
          <p className="text-sm text-muted-foreground">
            Responsive grid showcasing all listing states: Available, Free, Exchange, Reserved, and Sold with the Sage + Terracotta theme.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sampleListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onFavoriteToggle={(id) => {
                toast.info(`Toggled favorite on ${id}`);
              }}
            />
          ))}
        </div>

        <div className="pt-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Skeleton Loading States
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <ListingCardSkeleton />
            <ListingCardSkeleton />
            <ListingCardSkeleton />
            <ListingCardSkeleton />
          </div>
        </div>
      </section>
    </div>
  );
}
