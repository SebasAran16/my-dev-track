// Newest first. Consecutive entries with the same `companyId` render as one
// company with stacked roles. Descriptions live in the locale files under
// `experience.<key>`. Dates are "YYYY-MM-DD"; `end: null` means ongoing.
const ETHERMAIL_TOOLS = [
  "solidity",
  "aws",
  "mongodb",
  "nestjs",
  "typescript",
  "javascript",
  "kotlin",
  "chai",
  "html",
  "css",
];

export const experiences = [
  {
    key: "htec",
    companyId: "htec",
    role: "Software Engineer",
    start: "2026-08-03",
    end: null,
    tools: [],
    projects: [],
  },
  {
    key: "ethermailSenior",
    companyId: "ethermail",
    role: "Senior Web3 Fullstack Developer",
    start: "2024-07-14",
    end: "2026-05-31",
    tools: ETHERMAIL_TOOLS,
    projects: [
      { key: "txRay", name: "Tx-Ray", href: "https://ethermail.io/eaaw" },
      {
        key: "emtStrategy",
        name: "EMT Strategy",
        href: "https://ethermail.io/emt/pools/",
      },
      {
        key: "emailAirdrops",
        name: "Email-Airdrops",
        href: "https://ethermail.io/reward-emails",
      },
      {
        key: "marketingHub",
        name: "Marketing Hub",
        href: "https://ethermail.io/marketing-hub",
      },
      {
        key: "certikAudit",
        name: "Certik Audit",
        href: "https://skynet.certik.com/projects/ethermail",
      },
    ],
  },
  {
    key: "ethermailIntern",
    companyId: "ethermail",
    role: "Web3 Fullstack Intern Developer",
    start: "2023-03-06",
    end: "2024-07-14",
    tools: ETHERMAIL_TOOLS,
    projects: [
      {
        key: "smartContractMonitoring",
        name: "Smart Contract Monitoring",
        href: "https://ethermail.io/engagement-booster",
      },
    ],
  },
  {
    key: "fiverr",
    companyId: "fiverr",
    start: "2023-06-18",
    end: "2023-12-14",
    tools: [
      "solidity",
      "nextjs",
      "mongodb",
      "typescript",
      "javascript",
      "chai",
      "html",
      "css",
    ],
    projects: [],
  },
];
