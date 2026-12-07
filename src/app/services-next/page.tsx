import type { Metadata } from "next";
import { ServicesNext } from "@/components/services-next/services-next";

// Preview route for the rewritten Services page Not linked, not indexed.
// ?quotes=together leaves the client quotes out of the three ways, for comparison.
export const metadata: Metadata = {
  title: "Services | Studio Baggio",
  robots: { index: false, follow: false },
};

export default async function ServicesNextPage({ searchParams }: { searchParams: Promise<{ quotes?: string }> }) {
  const { quotes } = await searchParams;
  return <ServicesNext quotes={quotes === "together" ? "together" : "inside"} />;
}
