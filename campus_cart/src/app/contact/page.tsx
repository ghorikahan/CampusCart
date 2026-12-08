import { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact & Campus Support | CampusCart",
  description: "Get in touch with the CampusCart team for student support, safety reports, and campus expansion.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 pb-6 border-b border-border/60">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
            <Mail className="h-4 w-4" />
            Student Support & Help
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-foreground">
            Contact Campus Support
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Have questions about buying or selling, need assistance with your campus account, or want to report a suspicious listing? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold font-heading text-foreground">General Enquiries & Support</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              For account support, general feedback, or university partnership questions:
            </p>
            <a
              href="mailto:hello@campuscart.in"
              className="inline-block text-sm font-semibold text-primary hover:underline"
            >
              hello@campuscart.in
            </a>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold font-heading text-foreground">Trust, Safety & Dispute Reports</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              To report suspicious behavior, fraudulent listings, or campus safety issues:
            </p>
            <a
              href="mailto:safety@campuscart.in"
              className="inline-block text-sm font-semibold text-rose-600 dark:text-rose-400 hover:underline"
            >
              safety@campuscart.in
            </a>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <MessageCircle className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold font-heading text-foreground">Student Community Discord</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Connect with campus community ambassadors, share book recommendations, and request features:
            </p>
            <a
              href="https://community.campuscart.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              community.campuscart.in →
            </a>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold font-heading text-foreground">Campus Ambassador Program</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Want to lead CampusCart adoption at your university campus? Reach out to our student growth leads:
            </p>
            <a
              href="mailto:ambassadors@campuscart.in"
              className="inline-block text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline"
            >
              ambassadors@campuscart.in
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-border/60 flex justify-between items-center text-xs text-muted-foreground">
          <span>CampusCart • Verified Student Commerce</span>
          <Link href="/browse">
            <Button size="sm" variant="outline" className="rounded-xl">
              Browse Marketplace
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
