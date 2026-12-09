import type { Metadata } from "next";
import { ContactNext } from "@/components/pages-next/contact-next";
import { metadata as siteMetadata } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";

export const metadata: Metadata = pageMetadata({ ...siteMetadata.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      <ContactNext />
    </>
  );
}
