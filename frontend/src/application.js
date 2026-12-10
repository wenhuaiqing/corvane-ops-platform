// Everything that changes from one job application to the next lives here.
// Corvane Constructions is fictional and stays the same; this file names the
// firm the demo is being shown to, quotes their advertisement on each page,
// and holds the First 90 days page. To reuse the demo for another role, edit
// this file (and the README's "Current application" section) and redeploy.

export const APPLICATION = {
  firm: "Ontology",
  role: "Senior AI Engineer",
};

// Shown in the sidebar on every page, and on the Overview and First 90 days
// pages. Never remove it or make it less visible.
export const DISCLAIMER =
  `Corvane Constructions is a fictional company. Built for a job application to ${APPLICATION.firm}; ` +
  `not affiliated with or endorsed by ${APPLICATION.firm}. All data is synthetic.`;

// One line of the advertisement per page: the line that page answers.
export const BRIEFS = {
  overview: "Apply with your CV and, if you have one, a link to work we can look at.",
  bidSummary: "Experience designing systems for long-term maintainability",
  tradePlanner: "Digital workers that carry the repeatable work around people's judgement, not an AI layer added to existing tools",
  materialSupply: "Our AI agents don't live in demos. They do real work on real operations, alongside the people who remain accountable for it.",
  profitAndLoss: "Strong TypeScript and SQL, experience with a modern front-end framework, and cloud deployment, CI/CD and containers",
  balanceSheet: "The judgement to review code critically, whoever or whatever wrote it",
  relatedParty: "Ontology began in heavy industry, where a plausible answer is not enough.",
  dataAgent: "Experience building agentic workflows and orchestration tooling is a plus",
  firstDays: "We're accountable for outcomes, not just for shipping",
};

// The advertisement's own list: [quote, what is here, [[link label, path]]].
export const ASKED = [
  ["Build full-stack, agent-first software end to end: digital workers that carry the repeatable work around people's judgement",
   "Three workflow systems where the machine does the repeatable part and a person decides: supplier PDFs are parsed (with a model fallback for layouts no parser knows), then confirmed by a person before anything is recorded; labour requests are costed from a shared rate library, then decided by someone other than the requester.",
   [["Material Supply - PDF review", "/material-supply?job=2440&register=concrete"], ["Trade Planner", "/trade-planner"]]],
  ["Work in a way few teams do yet, orchestrating coding agents at scale",
   "The whole platform - backend, frontend, data generator, Terraform, CI - was written by directing Claude Code. What kept it correct was not the agent but the checks around it: a build that fails unless the data hashes to the pinned manifest, acceptance scenarios, parity tests between browser and server arithmetic, and a page check on every route at desktop and phone width.",
   [["Overview - the build checks itself", "/overview"], ["Trade Planner - parity", "/trade-planner?tab=library"]]],
  ["Our AI agents don't live in demos... a plausible answer is not enough",
   "The data agent writes one SQL query, a gate checks it, it runs read-only over views, and every answer carries its query and rows. It is graded on a fixed question set, including questions it must refuse rather than answer plausibly.",
   [["Data agent", "/data-agent"]]],
  ["5+ years of full-stack development, including software you've taken into production and supported with live customer data",
   "These systems are the kind I build and run in production for a construction group, written from scratch here on invented data: governed writes, an audit log that records refusals, per-feature migrations, recovery from a closed tab.",
   [["Bid Summary", "/bid-summary"], ["Overview", "/overview"]]],
  ["Strong TypeScript and SQL, a modern front-end framework, cloud deployment, CI/CD and containers",
   "React on the front, SQL throughout (DuckDB, views the agent reads, reconciliations), two containers on Azure Container Apps deployed by Terraform from GitHub Actions. Honest gap: this frontend is JavaScript (JSX), not TypeScript.",
   [["Profit and Loss", "/profit-and-loss"], ["Related Party Balance", "/related-party"]]],
  ["The judgement to review code critically, whoever or whatever wrote it",
   "Integer money so the browser preview and the server agree to the cent, proved case by case; seeded defects that tests must find from the data, never from the generator's list; refusals instead of warnings when a rule says no.",
   [["Trade Planner - parity", "/trade-planner?tab=library"], ["Related Party Balance", "/related-party"]]],
  ["Work closely with clients to confirm that what we build actually solves their problem",
   "Each system names the spreadsheet it replaces, and every page says what it is for in plain words and what it deliberately does not do. The plan below starts with the people who will use the work.",
   [["Overview", "/overview"]]],
  ["Clear communication, including with non-technical people",
   "Every refusal is a sentence a person can act on; every figure drills down to the entries that make it.",
   [["Balance Sheet", "/balance-sheet"]]],
];

export const PLAN = [
  {
    when: "Days 1-30: learn the harness and the client",
    items: [
      "Pair with the CTO on the in-house harness and delivery process until I can take a change from brief to production the way the team does.",
      "Ship one small change through the harness in week two, reviewed like any other, so the process is learned by doing.",
      "Read one digital worker end to end - its prompts, tools, evals and the decisions people overrule - and sit with the client staff who work beside it.",
    ],
  },
  {
    when: "Days 31-60: own one digital worker",
    items: [
      "Agree the outcome with the client in their terms (hours saved, errors caught, decisions made faster), and how it will be measured.",
      "Write the graded cases first - normal, hard and adversarial - so the coding agents build against a target, and nothing ships that the cases cannot see.",
      "Release to a small group, watch where people overrule the worker, and turn each overrule into a case.",
    ],
  },
  {
    when: "Days 61-90: support it, and give back to the harness",
    items: [
      "Run it on live data with the accountable people: a clear view of what the worker did, why, and what it was unsure of.",
      "Report the outcome against the measure agreed in month two, not against the feature list.",
      "Contribute one improvement to the harness from what I learned - most likely a check that catches a class of agent mistake earlier.",
    ],
  },
];

export const QUESTIONS = [
  "How does the harness decide that a coding agent's change is done - which checks, and who reviews?",
  "How is a digital worker graded before a client relies on it, and how are overrules fed back?",
  "What does the accountable person see when a worker is unsure, and what can they undo?",
  "Which parts of the stack are TypeScript and which are not, and why?",
  "What changes for clients in Canada - data residency, models, support hours?",
];
