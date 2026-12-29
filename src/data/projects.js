// Titles, descriptions and button labels live in the locale files under
// `portfolio.projectsMade.<key>`.
export const PROJECT_CATEGORIES = ["ethermail", "mutantApes", "personal"];

export const projects = [
  {
    key: "openclaw",
    category: "ethermail",
    image: "/projects/ethermail/openclaw.png",
    siteUrl: "https://clawhub.ai/ethersuite/moltmail-ethermail",
    tools: ["aws", "typescript", "javascript"],
  },
  {
    key: "marketingHub",
    category: "ethermail",
    image: "/projects/ethermail/marketing-hub.png",
    siteUrl: "https://ethermail.io/marketing-hub",
    tools: ["nestjs", "mongodb", "typescript", "javascript", "html", "css"],
  },
  {
    key: "emailAirdrops",
    category: "ethermail",
    image: "/projects/ethermail/email-airdrops.png",
    siteUrl: "https://ethermail.io/reward-emails",
    tools: ["solidity", "nestjs", "mongodb", "typescript", "javascript"],
  },
  {
    key: "emtStrategy",
    category: "ethermail",
    image: "/projects/ethermail/emt-strategy.png",
    siteUrl: "https://ethermail.io/emt/pools/",
    tools: ["solidity", "javascript", "chai"],
  },
  {
    key: "txRay",
    category: "ethermail",
    image: "/projects/ethermail/tx-ray.png",
    siteUrl: "https://ethermail.io/eaaw",
    tools: ["nestjs", "mongodb", "typescript", "javascript"],
  },
  {
    key: "smartContractMonitoring",
    category: "ethermail",
    image: "/projects/ethermail/smart-contract-monitoring.png",
    siteUrl: "https://ethermail.io/engagement-booster",
    tools: ["solidity", "nestjs", "mongodb", "typescript"],
  },
  {
    key: "nftMarketplace",
    category: "personal",
    image: "/projects/nft-marketplace.png",
    siteUrl: "https://nextjs-nft-marketplace-fcc-three.vercel.app/",
    codeUrl: "https://github.com/SebasAran16/hardhat-nft-marketplace-fcc",
    tools: ["solidity", "nextjs", "javascript", "chai", "html", "css"],
  },
  {
    key: "mutantBeers",
    category: "mutantApes",
    image: "/projects/mutant-apes-home.webp",
    siteUrl: "https://mutant-beers.vercel.app/",
    codeUrl: "https://github.com/SebasAran16/mutant-beers-landing-page",
    tools: ["nextjs", "javascript"],
  },
  {
    key: "defiContribute",
    category: "personal",
    image: "/projects/defi-home.webp",
    siteUrl: "https://defi-contribute.vercel.app/",
    codeUrl: "https://github.com/SebasAran16/hardhat-defi-contribute",
    tools: ["solidity", "nextjs", "javascript", "chai", "html", "css"],
  },
];
