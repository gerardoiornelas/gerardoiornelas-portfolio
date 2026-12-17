// Verified profile facts for Gerardo I. Ornelas.
// Source: plans/portfolio-aeo-score.md "VERIFIED FACTS" (LinkedIn, read 2026-12-10, approved as current).
// Add nothing here that is not in that list.

export interface ExperienceEntry {
  role: string
  employer: string
  dates: string
  summary?: string
}

export interface Education {
  degree: string
  field: string
  concentration: string
  institution: string
}

export interface ServiceProvider {
  name: string
  url?: string
}

export interface ServiceOffering {
  name: string
  description: string
  provider: ServiceProvider
}

export interface FaqEntry {
  question: string
  answer: string
}

export const contactEmail: string = "gerardo@violetek.com"

export const experienceLine: string =
  "Building software since 2009 (17+ years), including roles at Florida Blue, GE Digital, Verizon and American Family Insurance."

export const byline: string =
  "Articles written by Gerardo I. Ornelas, Managing Partner & CTO of Crittora and Principal of Violetek."

export const violetekDescription =
  "Violetek is the parent company and venture platform. It helps develop Crittora and DonorOps, and created WUN.ai."

export const experience: ExperienceEntry[] = [
  {
    role: "Managing Partner & CTO",
    employer: "Crittora",
    dates: "Mar 2025 – present",
    summary:
      "Sets the technical vision and strategy for a cryptographic control platform. Gerardo authored the Agent Permission Protocol (APP), which Crittora stewards.",
  },
  {
    role: "Principal",
    employer: "Violetek",
    dates: "Jul 2017 – present",
    summary: violetekDescription,
  },
  {
    role: "Senior Engineering Manager",
    employer: "American Family Insurance",
    dates: "Sep 2023 – Mar 2025",
  },
  {
    role: "UI Architect",
    employer: "American Family Insurance",
    dates: "May 2020 – Sep 2023",
    summary: "Worked on accessible web components and an enterprise component library.",
  },
  {
    role: "IT Manager, Design Technology",
    employer: "Verizon",
    dates: "Dec 2018 – Mar 2020",
    summary:
      "Led software engineers on UI development and the Verizon Design System component library.",
  },
  {
    role: "Senior Member of Technical Staff",
    employer: "Verizon",
    dates: "Aug 2017 – Dec 2018",
    summary:
      "Served as technical lead for the Verizon Reactive Framework, a React component library.",
  },
  {
    role: "Senior Software Engineer",
    employer: "GE Digital",
    dates: "Mar 2017 – Aug 2017",
  },
  {
    role: "Developer II → Senior IT Developer",
    employer: "Florida Blue",
    dates: "Dec 2011 – Mar 2017",
    summary: "Worked on front-end development, React and accessibility (WCAG).",
  },
  {
    role: "Earlier web roles",
    employer: "Coach, Inc.; Pro-Marketing; Jax Ice Machine",
    dates: "Mar 2009 – Dec 2011",
  },
]

export const education: Education = {
  degree: "B.S.",
  field: "Computing and Information Science",
  concentration: "Mobile Application Development",
  institution: "University of North Florida",
}

export const crittora: ServiceProvider = { name: "Crittora" }
export const xeoLabs: ServiceProvider = { name: "XEO Labs" }
export const violetek: ServiceProvider = { name: "Violetek LLC", url: "https://violetek.com" }

export const services: ServiceOffering[] = [
  {
    name: "Mortgage AI governance",
    description:
      "Through Crittora: designing controls for who or what may act in consequential mortgage workflows, under which limits, and what evidence is kept for review.",
    provider: crittora,
  },
  {
    name: "AI visibility and cross-engine strategy",
    description:
      "Through XEO Director by XEO Labs: making businesses legible, credible and findable across search and AI answers.",
    provider: xeoLabs,
  },
  {
    name: "Advisory, speaking and research",
    description: "Senior advisory work, speaking and research in high-trust markets.",
    provider: violetek,
  },
]

export const faqs: FaqEntry[] = [
  {
    question: "What does Gerardo I. Ornelas do?",
    answer:
      "Gerardo is a systems architect, founder and advisor working on two problems: governing what AI systems are allowed to do, and helping businesses be understood and found by search and answer engines.",
  },
  {
    question: "Who does Gerardo work with?",
    answer:
      "Mortgage and other high-trust organizations that need clear authority and reviewable evidence around AI, and businesses that want credible visibility across search and AI answers.",
  },
  {
    question: "What is mortgage AI governance?",
    answer:
      "It is deciding who or what may act in a consequential mortgage workflow, under which limits, and what evidence is kept for review. Crittora is being designed as a control and evidence layer for this.",
  },
  {
    question: "How can a business be found in AI answers?",
    answer:
      "Publish clear, specific and verifiable information that answer engines can read and attribute, then measure whether it is cited. XEO Director by XEO Labs is the visibility practice Gerardo works on. Visibility is not the same as revenue.",
  },
  {
    question: "What experience does Gerardo have?",
    answer:
      "Gerardo has built software since 2009, including engineering and leadership roles at Verizon, American Family Insurance, GE Digital and Florida Blue. Today Gerardo is Managing Partner and CTO of Crittora and Principal of Violetek.",
  },
  {
    question: "How do I start an engagement?",
    answer:
      "Send a briefing request through the contact form on this site, or email gerardo@violetek.com with your organization and the problem you want to solve.",
  },
]
