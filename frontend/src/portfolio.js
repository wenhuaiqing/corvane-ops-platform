// The demo is a portfolio piece shown with every job application, so nothing
// here names a particular employer or advertisement. Corvane Constructions is
// fictional. Tailoring to a role belongs in the resume and cover letter, not
// in the demo.

// Shown in the sidebar on every page, and on the Overview and First 90 days
// pages. Never remove it or make it less visible.
export const DISCLAIMER =
  "Corvane Constructions is a fictional company. A portfolio demo built for job applications; " +
  "not affiliated with or endorsed by any employer. All data is synthetic.";

// Who built it, so a forwarded link still leads back to the author and the code.
export const AUTHOR = {
  name: "Owen Wen",
  repo: "https://github.com/wenhuaiqing/corvane-ops-platform",
  linkedin: "",
};

// One line per page: the capability that page shows.
export const SHOWS = {
  overview: "Production-shaped software built end to end with AI coding tools, on synthetic data",
  bidSummary: "Systems designed for long-term maintainability: immutable revisions, per-feature migrations, recovery from a closed tab",
  tradePlanner: "Automation that carries the repeatable work while a person keeps the decision",
  materialSupply: "AI doing real work on operations - parsing supplier documents - with a person confirming before anything is recorded",
  profitAndLoss: "SQL and a modern front end over one ledger, deployed in containers from CI",
  balanceSheet: "Figures that can be checked: every number drills to the entries that make it",
  relatedParty: "Where a plausible answer is not enough: each break found and explained from both ledgers",
  dataAgent: "An agentic workflow with a SQL gate, read-only access and a graded question set",
  firstDays: "How I would start in a new team: listen first, then own one outcome",
};

// What data and AI engineering roles commonly ask for, and where each is shown:
// [ask, what is here, [[link label, path]]].
export const ASKED = [
  ["Build AI-enabled software end to end, where automation does the repeatable work and people keep the judgement",
   "Three workflow systems where the machine does the repeatable part and a person decides: supplier PDFs are parsed (with a model fallback for layouts no parser knows), then confirmed by a person before anything is recorded; labour requests are costed from a shared rate library, then decided by someone other than the requester.",
   [["Material Supply - PDF review", "/material-supply?job=2440&register=concrete"], ["Trade Planner", "/trade-planner"]]],
  ["Daily, hands-on use of AI coding tools",
   "The whole platform - backend, frontend, data generator, Terraform, CI - was written by directing Claude Code. What kept it correct was not the agent but the checks around it: a build that fails unless the data hashes to the pinned manifest, acceptance scenarios, parity tests between browser and server arithmetic, and a page check on every route at desktop and phone width.",
   [["Overview - the build checks itself", "/overview"], ["Trade Planner - parity", "/trade-planner?tab=library"]]],
  ["Agentic workflows that can be trusted with real questions",
   "The data agent writes one SQL query, a gate checks it, it runs read-only over views, and every answer carries its query and rows. It is graded on a fixed question set, including questions it must refuse rather than answer plausibly.",
   [["Data agent", "/data-agent"]]],
  ["Software taken into production and supported",
   "These systems are the kind I build and run in production for a construction group, written from scratch here on invented data: governed writes, an audit log that records refusals, per-feature migrations, recovery from a closed tab.",
   [["Bid Summary", "/bid-summary"], ["Overview", "/overview"]]],
  ["SQL, a modern front-end framework, cloud deployment, CI/CD and containers",
   "React on the front, SQL throughout (DuckDB, views the agent reads, reconciliations), two containers on Azure Container Apps deployed by Terraform from GitHub Actions. The React frontend is written in JavaScript, not TypeScript.",
   [["Profit and Loss", "/profit-and-loss"], ["Related Party Balance", "/related-party"]]],
  ["Reviewing code critically, whoever or whatever wrote it",
   "Integer money so the browser preview and the server agree to the cent, proved case by case; seeded defects that tests must find from the data, never from the generator's list; refusals instead of warnings when a rule says no.",
   [["Trade Planner - parity", "/trade-planner?tab=library"], ["Related Party Balance", "/related-party"]]],
  ["Working with the business to solve the right problem",
   "Each system names the spreadsheet it replaces, and every page says what it is for in plain words and what it deliberately does not do.",
   [["Overview", "/overview"]]],
  ["Clear communication, including with non-technical people",
   "Every refusal is a sentence a person can act on; every figure drills down to the entries that make it.",
   [["Balance Sheet", "/balance-sheet"]]],
];

export const PLAN = [
  {
    when: "Days 1-30: listen and learn how the team builds",
    items: [
      "Learn the team's stack, delivery process and review habits until I can take a change from request to production the way they do.",
      "Ship one small change in the first fortnight, reviewed like any other, so the process is learned by doing.",
      "Sit with the people who use the systems; list where they go back to a spreadsheet or a workaround.",
    ],
  },
  {
    when: "Days 31-60: own one outcome",
    items: [
      "Agree one outcome with the people who will rely on it, in their terms (hours saved, errors caught, decisions made faster), and how it will be measured.",
      "Write the checks first - normal, hard and adversarial cases - so the work, mine or an AI tool's, is built against a target.",
      "Release to a small group, watch where people overrule or work around it, and turn each into a fix or a test.",
    ],
  },
  {
    when: "Days 61-90: run it, and improve how we build",
    items: [
      "Support it on live data with the accountable people: a clear view of what it did, why, and what it was unsure of.",
      "Report against the measure agreed in month two, not against the feature list.",
      "Leave one improvement to the team's tooling or process - most likely a check that catches a class of mistake earlier.",
    ],
  },
];

export const QUESTIONS = [
  "Which system would hurt most if it broke on a Monday morning, and who would notice first?",
  "How does a change get from request to production today - which checks, and who reviews?",
  "Where do people still keep a spreadsheet beside the system, and why?",
  "What is the rule on which data may go to which model?",
  "How will we know, in six months, that the work made a difference?",
];
