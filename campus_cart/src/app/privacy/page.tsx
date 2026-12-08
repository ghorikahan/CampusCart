import { Metadata } from "next";
import Link from "next/link";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | CampusCart",
  description: "Read how CampusCart protects student privacy, handles account data, and respects campus trust.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 pb-6 border-b border-border/60">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
            <Shield className="h-4 w-4" />
            Trust & Security
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: November 2026 • CampusCart Student Trading Network
          </p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-sm text-foreground/90 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">1. Information We Collect</h2>
            <p>
              When you register for CampusCart, we collect basic student details necessary to verify community membership: your name, university email address, university name, academic major, and voluntary profile bio or phone contact information.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">2. How We Use Your Data</h2>
            <p>
              Your data is exclusively utilized to power campus marketplace services: displaying your verified student badge to potential trading partners, notifying you of buyer offers, and preventing automated spam or fraudulent postings.
            </p>
            <p className="font-semibold text-foreground">
              We never sell student data, personal emails, or contact records to commercial advertisers or third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">3. Marketplace Visibility & Contact Privacy</h2>
            <p>
              Your phone number is hidden by default and is only visible if you explicitly toggle &quot;Show phone number on public listings&quot; within your Profile Settings. Campus location coordinates are rounded to approximate campus zones rather than private residence halls.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-foreground">4. Account Deletion & Data Rights</h2>
            <p>
              You may request complete account de-identification or data erasure at any time by contacting our student privacy team at <a href="mailto:privacy@campuscart.in" className="text-primary hover:underline">privacy@campuscart.in</a>.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-border/60 flex justify-between items-center text-xs text-muted-foreground">
          <span>Questions? Email privacy@campuscart.in</span>
          <Link href="/" className="text-primary hover:underline font-medium">
            ← Return to CampusCart
          </Link>
        </div>
      </div>
    </div>
  );
}
