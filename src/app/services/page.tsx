import type { Metadata } from "next";
import { ServicesNext } from "@/components/services-next/services-next";
import { metadata as siteMetadata } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  ...siteMetadata.services,
  path: "/services"
});

const pageUrl = `${siteUrl}/services`;

// The three ways of working, as the page names them, each at its own address on the page.
const ways = [
  { name: "Embedded AI Partner", id: "embedded" },
  { name: "AI Strategy & Implementation Leadership", id: "leadership" },
  { name: "Independent AI Advisory & Oversight", id: "advisory" }
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#services`,
      name: "AI strategy, systems and implementation",
      serviceType: "AI strategy, systems and implementation",
      description: siteMetadata.services.description,
      url: pageUrl,
      areaServed: "GB",
      provider: {
        "@type": "Organization",
        name: "Studio Baggio Ltd",
        url: siteUrl
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Working with Studio Baggio",
        itemListElement: ways.map((way) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: way.name,
            url: `${pageUrl}#${way.id}`
          }
        }))
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Studio Baggio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: pageUrl }
      ]
    }
  ]
};

export default function ServicesPage() {
  return (
    <>
      <script
        id="studio-baggio-services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesNext />
    </>
  );
}
