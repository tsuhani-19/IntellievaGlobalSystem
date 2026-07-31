import { Server, Code2, Users } from "lucide-react";

export const PILLARS = [
  {
    key: "it",
    slug: "it-management",
    path: "/it-management",
    label: "IT Management",
    short: "Infrastructure & operations",
    icon: Server,
    color: "var(--color-node-a)",
    node: { x: 90, y: 60 },
    summary:
      "Infrastructure and operations run as one accountable system, not a stack of open tickets.",
    points: [
      "Cloud & on-prem infrastructure monitoring, patching, and uptime ownership",
      "Network security, access control, and backup / disaster-recovery planning",
      "Tiered helpdesk with real SLAs, not a shared inbox",
      "Vendor and license management across your existing tool stack",
      "Quarterly infrastructure reviews with a written risk report",
    ],
    engagementNote:
      "Most IT Management engagements start with a two-week infrastructure audit before any monitoring contract is signed.",
    metrics: [
      { label: "Response", value: "Same day", hint: "Priority tickets" },
      { label: "Coverage", value: "AMC", hint: "Hardware & network" },
      { label: "Reviews", value: "Quarterly", hint: "Written risk notes" },
    ],
  },
  {
    key: "dev",
    slug: "software-development",
    path: "/software-development",
    label: "Software Development",
    short: "Products & internal tools",
    icon: Code2,
    color: "var(--color-node-b)",
    node: { x: 300, y: 190 },
    summary:
      "Products and internal tools built to be owned and extended, not just shipped and forgotten.",
    points: [
      "Web and mobile applications, from architecture through release",
      "API design, systems integration, and legacy modernization",
      "Internal tooling and workflow automation for operations teams",
      "Ongoing engineering support after launch — versioned, documented, tested",
      "Code and architecture audits for existing products you didn't build here",
    ],
    engagementNote:
      "Every build ships with a handover document and a working staging environment — no black-box deliverables.",
    metrics: [
      { label: "Updates", value: "Every week", hint: "You see progress" },
      { label: "Preview", value: "Before go-live", hint: "Test it first" },
      { label: "Handover", value: "Fully explained", hint: "Nothing hidden" },
    ],
    snippet: [
      { tone: "muted", text: "This week's work is ready for you to try" },
      { tone: "accent", text: "A private preview link has been shared" },
      { tone: "muted", text: "Guides and login details are attached" },
      { tone: "ok", text: "✓ Checks passed — waiting for your review" },
    ],
  },
  {
    key: "hr",
    slug: "hr-recruitment",
    path: "/hr-recruitment",
    label: "HR Recruitment",
    short: "Technical hiring & staffing",
    icon: Users,
    color: "var(--color-node-c)",
    node: { x: 90, y: 320 },
    summary:
      "Technical hiring handled by people who can actually vet the skill set, not just the résumé.",
    points: [
      "Direct-hire, contract, and contract-to-hire technical placements",
      "Role scoping, technical screening, and shortlist delivery in days, not months",
      "Workforce planning for teams scaling engineering or IT headcount",
      "Payroll, compliance, and onboarding administration for placed staff",
      "Structured interview loops built around the actual role, not a template",
    ],
    engagementNote:
      "Shortlists are delivered pre-screened by someone who has worked the role being hired for.",
    metrics: [
      { label: "Shortlist", value: "Pre-screened", hint: "Skill-checked" },
      { label: "Modes", value: "3", hint: "Hire · contract · C2H" },
      { label: "Follow-up", value: "Onboarding", hint: "Through joining" },
    ],
    pipeline: [
      { stage: "Open", count: "Brief locked" },
      { stage: "Screen", count: "Skill check" },
      { stage: "Shortlist", count: "Client review" },
      { stage: "Offer", count: "Close" },
    ],
  },
];

export function getPillarBySlugPath(path) {
  return PILLARS.find((p) => p.path === path);
}
