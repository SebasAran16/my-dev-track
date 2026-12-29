const tool = (name, file) => ({ name, icon: `/languagesAndTools/${file}` });

export const TOOLS = {
  solidity: tool("Solidity", "solidity.svg"),
  aws: tool("AWS", "aws.svg"),
  mongodb: tool("MongoDB", "mongodb.svg"),
  nestjs: tool("NestJS", "nestjs.svg"),
  nextjs: tool("Next.js", "nextjs.svg"),
  typescript: tool("TypeScript", "typescript.svg"),
  javascript: tool("JavaScript", "javascript.svg"),
  kotlin: tool("Kotlin", "kotlin.svg"),
  chai: tool("Chai", "chai.svg"),
  html: tool("HTML", "html.svg"),
  css: tool("CSS", "css.svg"),
  c: tool("C", "c-original.svg"),
  graphql: tool("GraphQL", "graphql-plain-wordmark.svg"),
};

// Known tools that no listed job or project uses.
export const EXTRA_TOOL_IDS = ["c", "graphql"];
