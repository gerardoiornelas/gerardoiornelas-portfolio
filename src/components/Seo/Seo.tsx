import React from "react"

const SITE_NAME = "Gerardo I. Ornelas"
const SITE_URL = "https://www.gerardoiornelas.com"
export const GERARDO_PERSON_ID = `${SITE_URL}/#person`
const DEFAULT_TITLE =
  "Gerardo I. Ornelas | Governed AI & Trusted Visibility"
const DEFAULT_DESCRIPTION =
  "Gerardo I. Ornelas is a systems architect, founder, and advisor working on mortgage AI governance, execution evidence, and AI-era visibility systems."
const DEFAULT_IMAGE = "/brand.png"
export const VIOLETEK_ORG_ID = "https://violetek.com/#organization"

// JSON.stringify leaves "<", ">" and "&" as-is; inside a <script> a "</script>" in any
// string would end the block early. Escaping them as \u sequences keeps the JSON identical.
const serializeJsonLd = (schema: Record<string, unknown>) =>
  JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .split(String.fromCharCode(0x2028))
    .join("\\u2028")
    .split(String.fromCharCode(0x2029))
    .join("\\u2029")

interface SeoProps {
  title?: string
  description?: string
  pathname?: string
  image?: string
  type?: "website" | "article"
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

const toAbsoluteUrl = (value: string) => {
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value
  }

  if (value.startsWith("/")) {
    return `${SITE_URL}${value}`
  }

  return `${SITE_URL}/${value}`
}

const getCanonicalUrl = (pathname?: string) => {
  if (!pathname || pathname === "/") return SITE_URL
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`
  return `${SITE_URL}${normalized}`
}

export const Seo: React.FC<SeoProps> = ({
  title,
  description,
  pathname,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}) => {
  const resolvedTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
  const resolvedDescription = description ?? DEFAULT_DESCRIPTION
  const canonicalUrl = getCanonicalUrl(pathname)
  const imageUrl = toAbsoluteUrl(image)

  const baseSchemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": GERARDO_PERSON_ID,
      name: "Gerardo I. Ornelas",
      url: SITE_URL,
      jobTitle: "Systems Architect, Founder, and Advisor",
      description: DEFAULT_DESCRIPTION,
      knowsAbout: [
        "Mortgage AI governance",
        "AI controls and evidence",
        "Mortgage AI oversight",
        "Answer Engine Optimization",
        "Search Engine Optimization",
        "Cross-engine visibility",
        "Agent Permission Protocol",
      ],
      sameAs: [
        "https://www.github.com/gerardoiornelas",
        "https://x.com/gerardoiornelas",
        "https://www.linkedin.com/in/gerardo-i-ornelas/",
      ],
      worksFor: [
        {
          "@type": "Organization",
          name: "Crittora",
          url: "https://www.crittora.com/",
        },
        {
          "@type": "Organization",
          "@id": VIOLETEK_ORG_ID,
          name: "Violetek LLC",
          url: "https://violetek.com",
        },
      ],
    },
  ]

  const extraSchemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  const schemas = [...baseSchemas, ...extraSchemas]

  return (
    <>
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {schemas.map((schema, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
        />
      ))}
    </>
  )
}

export const seoDefaults = {
  siteName: SITE_NAME,
  siteUrl: SITE_URL,
}
