import type { StaticImageData } from "next/image";
import iosChart from "@/assets/breakout-alerts-ios-chart.png";
import iosFeed from "@/assets/breakout-alerts-ios-feed.png";
import webFeed from "@/assets/breakout-alerts-web.png";

export const site = {
  name: "Preston Moore II",
  shortName: "Preston Moore",
  role: "Senior Frontend Engineer",
  location: "Los Angeles, CA",
  url: "https://www.prestonmoore.io",
  email: "caroham29@gmail.com",
  linkedin: "https://www.linkedin.com/in/p-moore-jr",
  github: "https://github.com/PrestonMoore44",
  resume: "/Preston_Moore_Resume.pdf",
  description:
    "Senior Frontend Engineer leading frontend for TPN+ at the Motion Picture Association. React, TypeScript, Next.js, and LLM-backed product work.",
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "10 hrs", label: "of manual QC saved every week by an AI reviewer I designed" },
  { value: "+45%", label: "meeting engagement in 2 months after a dashboard redesign" },
  { value: "$450K", label: "revenue in Lindy\u2019s first 30 days, on billing I built" },
  { value: "6", label: "engineers led through end-to-end delivery" },
];

export interface Shot {
  src: StaticImageData;
  alt: string;
}

export interface Project {
  title: string;
  context: string;
  summary: string;
  outcome: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  shots?: { web: Shot; phones: Shot[] };
}

export const projects: Project[] = [
  {
    title: "Breakout Alerts",
    context: "Founder · solo build",
    summary:
      "An automated trading-signals and bot-execution platform: algorithmic strategy engine, trade execution through broker APIs, and Stripe subscription billing. Web app, separate API service, and a React Native app.",
    outcome: "Web app shipped, mobile app on TestFlight.",
    tags: ["Next.js", "React Native", "Node.js", "PostgreSQL", "Stripe"],
    href: "https://breakoutalerts.io",
    linkLabel: "breakoutalerts.io",
    shots: {
      web: { src: webFeed, alt: "Breakout Alerts web dashboard showing the live signal feed and strategy performance" },
      phones: [
        { src: iosFeed, alt: "Breakout Alerts iOS app signal feed" },
        { src: iosChart, alt: "Breakout Alerts iOS app signal detail with price chart" },
      ],
    },
  },
  {
    title: "First Pass",
    context: "Motion Picture Association · TPN+",
    summary:
      "An AI reviewer integrated at assessment submission and re-review. Findings stay admin-only until a person accepts them.",
    outcome: "Saved the Operations team 10 hours a week of manual QC.",
    tags: ["LLM integration", "React", "TypeScript"],
  },
  {
    title: "QC Workflow System",
    context: "Motion Picture Association · TPN+",
    summary:
      "An in-platform QC system with threaded comment and issue models, a six-state issue lifecycle, and an append-only event log for KPI reporting. I authored the PRD and architected the build.",
    outcome: "Replaced an external Monday.com process.",
    tags: ["System design", "React", "TypeScript"],
  },
  {
    title: "Assessor Dashboard",
    context: "Motion Picture Association · TPN+",
    summary:
      "Redesigned the Assessor experience, turning the profile landing page into a persona-based dashboard.",
    outcome: "Meeting engagement up 45% in 2 months.",
    tags: ["React", "TypeScript", "Material UI"],
  },
  {
    title: "Credits Billing",
    context: "Lindy",
    summary:
      "A credits-based billing and usage-tracking system designed and built from scratch before launch, with real-time visibility into per-user consumption.",
    outcome: "Helped the company scale to $450K in revenue in its first 30 days.",
    tags: ["Stripe API", "Orb API", "MongoDB"],
  },
  {
    title: "Partner Resource Center",
    context: "Motion Picture Association · TPN+",
    summary:
      "An interactive document library, led end to end, that helps partners prepare for security assessments.",
    outcome: "Boosted security readiness and engagement across thousands of users.",
    tags: ["React", "TypeScript"],
  },
];

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  points: string[];
}

export const roles: Role[] = [
  {
    company: "Motion Picture Association",
    title: "Senior Frontend Engineer",
    period: "Mar 2024 – Present",
    location: "Los Angeles, CA · Remote",
    points: [
      "Lead frontend engineering for TPN+, a security and compliance SaaS platform managing assessment, remediation, verification, and badge-award workflows.",
      "Architected an in-platform QC workflow system and designed First Pass, an AI reviewer that runs at assessment submission and re-review.",
      "Own high-complexity React and TypeScript areas spanning role-based access, dynamic forms, session handling, and admin evidence review.",
    ],
  },
  {
    company: "Lindy",
    title: "Full Stack Engineer",
    period: "Aug 2023 – Mar 2024",
    location: "San Francisco, CA",
    points: [
      "Designed and built a credits-based billing and usage-tracking system from scratch pre-launch using MongoDB, the Stripe API, and the Orb API.",
      "Led development of Project Onboarding for the Lindy marketplace, implementing OAuth for Google, GitLab, and GitHub and incorporating creator-provided LLM onboarding instructions.",
    ],
  },
  {
    company: "Bitwise Industries",
    title: "Lead Full Stack Software Engineer",
    period: "Jan 2021 – Jun 2023",
    location: "California · Remote",
    points: [
      "Led a 6-person team through end-to-end delivery of multiple full-stack applications, running daily standups and sprint ceremonies.",
      "Built Kids-Care, a daycare management application used by a daycare franchise to run operations across multiple facilities and hundreds of children.",
      "Built serverless AWS backends with Lambda, S3, CloudFront, SQS, and SNS.",
    ],
  },
  {
    company: "Joseph Gallo Farms",
    title: "Software Developer",
    period: "Jan 2018 – Jan 2021",
    location: "Atwater, CA",
    points: [
      "Built an in-house CRM and real-time production-line metrics apps, increasing operational efficiency 25% in 3 months.",
      "Replaced paper-based processes across multiple departments with custom full-stack applications and Node microservices.",
      "Coached and onboarded junior developers and interns onto multiple custom-built platforms.",
    ],
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "HTML/CSS"] },
  {
    label: "Frameworks",
    items: ["React", "Redux", "Next.js", "React Native", "Angular", "Node.js", "Express", "NestJS", "Material UI"],
  },
  {
    label: "Cloud & Data",
    items: ["AWS Lambda", "S3", "CloudFront", "SQS", "SNS", "Vercel", "PostgreSQL", "MongoDB"],
  },
  {
    label: "Practices",
    items: ["Frontend architecture", "System design", "LLM integration", "REST APIs", "OAuth", "RBAC", "Stripe", "CI/CD"],
  },
];

export const credentials = [
  { title: "AWS Certified Cloud Practitioner", detail: "Amazon Web Services · Apr 2024 – Apr 2027" },
  { title: "Fresno Pacific University", detail: "Coursework toward B.S. in Computer Information Systems · 2019 – 2023" },
];
