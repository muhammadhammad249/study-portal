import { Suspense } from "react";
import ContactClient from "@/components/student/ContactClient";

export const metadata = {
  title: "Contact — Study Portal",
  description:
    "Tell us what you need help with and we'll reply by email.",
};

function ContactSkeleton() {
  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 py-16">
      <div className="h-[440px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border-soft)] animate-pulse" />
    </div>
  );
}

export default function StudentContactPage() {
  return (
    <Suspense fallback={<ContactSkeleton />}>
      <ContactClient />
    </Suspense>
  );
}
