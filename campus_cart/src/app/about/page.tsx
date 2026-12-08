import { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, ShieldCheck, HeartHandshake, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About CampusCart | The Student Marketplace",
  description: "Learn about CampusCart's mission to make college life more affordable and sustainable.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-border/60 bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            Built By Students, For Students
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-heading text-foreground max-w-3xl mx-auto leading-tight">
            Making college life affordable, circular, and connected.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            CampusCart is the verified peer-to-peer student marketplace. We connect campus communities to buy, sell, exchange, and donate textbooks, tech, and dorm essentials with zero platform fees.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link href="/browse">
              <Button size="lg" className="rounded-xl gap-2 font-medium">
                <ShoppingBag className="h-4 w-4" />
                Explore Marketplace
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="rounded-xl gap-2">
                Join Your Campus
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-foreground">Verified Students Only</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every buyer and seller verifies their institutional email. No anonymous strangers or commercial scalpers.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-foreground">Safe On-Campus Handoffs</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Meet at the campus library, student union, or dining hall. Avoid expensive shipping costs and delivery delays.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-foreground">100% Free & Open</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                CampusCart takes 0% cut from student transactions. What you agree on with your peer is 100% yours.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
