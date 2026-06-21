"use client";

import LangToggle from "@/components/LangToggle";
import LinkInBio from "@/components/LinkInBio";

export default function PublicPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-mint/40 to-[var(--bg)]">
      {/* Minimal visitor chrome — language toggle only, no admin/edit/upsell */}
      <div className="flex justify-end px-5 py-4">
        <LangToggle />
      </div>
      <div className="px-4 pb-16 pt-2">
        <LinkInBio />
      </div>
    </div>
  );
}
