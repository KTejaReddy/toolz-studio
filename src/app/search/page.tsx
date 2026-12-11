import { Suspense } from "react";
import type { Metadata } from "next";
import SearchResultsClient from "@/components/SearchResultsClient";

export const metadata: Metadata = {
  title: "Search Results",
  description: "Search free and verified AI tools by name, description, category, features, and access type.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-zinc-400">Loading search...</div>}>
      <SearchResultsClient />
    </Suspense>
  );
}
