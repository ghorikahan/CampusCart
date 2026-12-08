import { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | CampusCart",
  description: "Terms and guidelines for using the CampusCart student peer-to-peer marketplace.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 pb-6 border-b border-border/60">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
            <FileText className="h-4 w-4" />
            Community Guidelines
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground">
            Effective: November 2026 • CampusCart Student Trading Network
          </p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-sm text-foreground/90 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">1. Campus Peer Trading Platform</h2>
            <p>
              CampusCart provides a software venue for verified university students to publish listings, exchange second-hand study materials, and negotiate physical item handovers. CampusCart is not a direct merchant, escrow agent, or delivery intermediary.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">2. Prohibited Items</h2>
            <p>
              Users may not list illegal substances, weapons, alcohol, prescription medications, counterfeit academic credentials, stolen university property, or pirated exam answer keys. Any violation results in immediate account suspension and university notification.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">3. Safety & On-Campus Meetings</h2>
            <p>
              Students agree to arrange transactions in populated, public campus environments (libraries, cafeterias, student centers) during daylight hours. Always inspect items thoroughly prior to completing cash or UPI payment transfers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">4. Honor Code & Respectful Behavior</h2>
            <p>
              CampusCart is built on university honor codes. Users must communicate respectfully, honor agreed pickup appointments, and accurately describe the wear, condition, and defects of items offered.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-border/60 flex justify-between items-center text-xs text-muted-foreground">
          <span>Questions or reporting an issue? hello@campuscart.in</span>
          <Link href="/" className="text-primary hover:underline font-medium">
            ← Return to CampusCart
          </Link>
        </div>
      </div>
    </div>
  );
}
