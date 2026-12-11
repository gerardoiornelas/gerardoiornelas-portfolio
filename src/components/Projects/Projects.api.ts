import cuid from "cuid"

import ImgCrittora from "../../images/projects/crittora.png?url"
import ImgWUN from "../../images/projects/wun.png?url"
import ImgXEOLabs from "../../images/projects/xeo-labs-wordmark.svg?url"

interface ProjectData {
  id: string
  title: string
  description: string[]
  signal: string
  imgSrc: string
  imgAlt: string
  url: string
  imgWidth?: number
  imgHeight?: number
  anchor?: string
  github?: string
}

const wunSignal =
  "A node does one useful job, declares what it can touch and change, and is checked before it runs."

const projectsData: ProjectData[] = [
  {
    id: cuid(),
    title: `Mortgage AI Governance`,
    description: [
      "Through Crittora: design controls for who or what may act in consequential mortgage workflows, under which limits, and what evidence should be retained for review.",
    ],
    signal:
      "Crittora is being designed as a control and evidence layer for mortgage AI. Public implementation and outcome evidence are maintained separately from this positioning statement.",
    imgSrc: ImgCrittora,
    imgAlt: "Crittora mortgage AI governance logo",
    imgWidth: 128,
    imgHeight: 84,
    url: `https://www.crittora.com/`,
  },
  {
    id: cuid(),
    title: `XEO Director`,
    description: [
      "Through XEO Director, by XEO Labs: make businesses legible, credible, and findable across search, AI answers, content, and conversion surfaces.",
    ],
    signal:
      "Cross-engine strategy joins business performance, SEO, and answer-engine optimization into one visibility system.",
    imgSrc: ImgXEOLabs,
    imgAlt: "XEO Labs wordmark logo",
    imgWidth: 200,
    imgHeight: 84,
    url: `https://xeolabs.ai/`,
  },
  {
    id: cuid(),
    title: `WUN.ai: Web Utility Nodes`,
    description: [
      "Through WUN.ai: signed Web Utility Nodes, small tools built on one open interface that people and AI agents can use safely.",
      wunSignal,
    ],
    signal: wunSignal,
    imgSrc: ImgWUN,
    imgAlt: "WUN.ai logo",
    imgWidth: 128,
    imgHeight: 84,
    url: `https://wun.ai/`,
  },
]

export { projectsData }
