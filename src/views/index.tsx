import { withPage } from "../lib/site"
import React from "react"
import type { HeadFC } from "../lib/site"
import { ScrollContainer } from "../components/ScrollContainer"
import { Seo } from "../components/Seo"
import { VIOLETEK_ORG_ID } from "../components/Seo/Seo"
import { contactEmail, faqs, services, violetek } from "../content/profile"
import type { ServiceProvider } from "../content/profile"

const ScrollContainerPage: React.FC = () => {
  return <ScrollContainer />
}

const SCHEMA_CONTEXT = "https://schema.org"

const homepageSchema = {
  "@context": SCHEMA_CONTEXT,
  "@type": "WebPage",
  name: "Gerardo I. Ornelas | Governed AI & Trusted Visibility",
  url: "https://www.gerardoiornelas.com/",
  description:
    "Gerardo I. Ornelas works on mortgage AI governance, execution evidence, AI-era visibility systems, and experimental research on evidence in AI-assisted software work.",
  about: [
    { "@type": "Thing", name: "Mortgage AI governance" },
    { "@type": "Thing", name: "AI answer-engine visibility" },
    { "@type": "Thing", name: "AI controls and evidence" },
    { "@type": "Thing", name: "AI visibility" },
    { "@type": "Thing", name: "Cross-engine strategy" },
  ],
}

// Must be the first top-level Organization node on the page: the scorer takes the first
// top-level Organization/LocalBusiness name as the business name. Seo's sitewide WebSite and
// Person come first, but neither is an Organization (Person.worksFor is nested, not top-level).
const businessSchema = {
  "@context": SCHEMA_CONTEXT,
  "@type": ["ProfessionalService", "Organization"],
  "@id": VIOLETEK_ORG_ID,
  name: violetek.name,
  url: violetek.url,
  description:
    "Violetek is the parent company and venture platform of Gerardo I. Ornelas. It helps develop Crittora, DonorOps and WUN.ai.",
  email: contactEmail,
  foundingDate: "2017",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Antonio",
    addressRegion: "TX",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: "Gerardo I. Ornelas",
    url: "https://www.gerardoiornelas.com",
  },
}

const providerRef = (provider: ServiceProvider) =>
  provider === violetek
    ? { "@id": VIOLETEK_ORG_ID }
    : {
        "@type": "Organization",
        name: provider.name,
        ...(provider.url ? { url: provider.url } : {}),
      }

const serviceSchemas = services.map((service) => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "Service",
  name: service.name,
  description: service.description,
  provider: providerRef(service.provider),
}))

const faqSchema = {
  "@context": SCHEMA_CONTEXT,
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

const homepageJsonLd: Record<string, unknown>[] = [
  homepageSchema,
  businessSchema,
  ...serviceSchemas,
  faqSchema,
]

export const Head: HeadFC = () => (
  <Seo
    title="Governed AI & Trusted Visibility"
    description="Gerardo I. Ornelas works on mortgage AI governance, execution evidence, and AI-era visibility systems."
    pathname="/"
    jsonLd={homepageJsonLd}
  />
)

export default withPage(ScrollContainerPage)
