import type { Metadata } from "next";
import { ProductsNext } from "@/components/products-next/products-next";
import { metadata as siteMetadata } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";

export const metadata: Metadata = pageMetadata({ ...siteMetadata.work, path: "/work" });

export default function WorkPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Products", path: "/work" }]} />
      <ProductsNext />
    </>
  );
}
