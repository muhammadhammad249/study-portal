import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import ContactClient from "@/components/student/ContactClient";

export const metadata = {
  title: "Contact Support | StudentCloud UK",
  description:
    "Submit a support ticket or reach out for UK Cloud Browser and payment verification help.",
};

async function ContactContent() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/login");
  }

  return (
    <ContactClient
      user={{
        fullName: currentUser.fullName || "Student",
        email: currentUser.email || "",
      }}
    />
  );
}

function ContactSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="h-[460px] rounded-3xl bg-[#111116] border border-white/10 animate-pulse" />
    </div>
  );
}

export default function StudentContactPage() {
  return (
    <Suspense fallback={<ContactSkeleton />}>
      <ContactContent />
    </Suspense>
  );
}