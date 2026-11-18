const SOURCES = {
  "plugins": [
    "Agent Plugins",
    "https://docs.github.com/en/copilot/reference/plugin-and-marketplace-reference"
  ],
  "review": [
    "Skills and MCP context in code review",
    "https://docs.github.com/en/copilot/concepts/agents/code-review"
  ],
  "overview": [
    "Customization overview",
    "https://code.visualstudio.com/docs/agent-customization/overview"
  ],
  "instructions": [
    "Repository instructions",
    "https://code.visualstudio.com/docs/agent-customization/custom-instructions"
  ],
  "skills": [
    "Agent Skills",
    "https://code.visualstudio.com/docs/agent-customization/agent-skills"
  ],
  "evals": [
    "Copilot Evals preview",
    "https://github.com/github/evals/releases/tag/copilot-evals-v0.23.42"
  ],
  "starter": [
    "Plugin marketplace starter",
    "https://github.com/github/plugin-marketplace-starter"
  ],
  "ci": [
    "Evals Action",
    "https://github.com/github/evals-action"
  ],
  "agentPlugins": [
    "Agent Plugins specification",
    "https://agent-plugins.org/specification"
  ],
  "authoring": [
    "Plugin authoring reference",
    "https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference"
  ],
  "canvas": [
    "Canvas extensions",
    "https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-canvas-extensions"
  ],
  "marketplaceRef": [
    "GitHub plugin and marketplace reference",
    "https://docs.github.com/en/copilot/reference/plugin-and-marketplace-reference"
  ],
  "cliPlugins": [
    "Copilot CLI plugin reference",
    "https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference"
  ],
  "enterprisePlugins": [
    "Manage plugin marketplaces and plugins with managed settings",
    "https://docs.github.com/enterprise-cloud@latest/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/manage-plugin-marketplaces-and-plugins"
  ],
  "managed": [
    "Managed settings",
    "https://code.visualstudio.com/docs/enterprise/manage-ai-settings"
  ],
  "vscodeCanvas": [
    "Canvases in VS Code",
    "https://code.visualstudio.com/docs/agents/run/canvases"
  ],
  "vscodeAutomations": [
    "Automations in VS Code",
    "https://code.visualstudio.com/docs/agents/run/automations"
  ],
  "ghAutomations": [
    "About automations",
    "https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations"
  ],
  "connectorDocs": [
    "Copilot connectors",
    "https://docs.github.com/en/copilot/concepts/customizations/copilot-connectors"
  ],
  "connectors": [
    "Copilot Connectors",
    "https://code.visualstudio.com/updates/v1_144#_connect-services-with-copilot-connectors-preview"
  ],
  "security": [
    "GitHub Security canvas",
    "https://docs.github.com/en/copilot/how-tos/github-copilot-app/view-and-fix-security-alerts"
  ],
  "securityExample": [
    "GitHub Security plugin and screenshot",
    "https://github.com/github/awesome-copilot/tree/main/extensions/github-security"
  ],
  "azure": [
    "Azure canvases",
    "https://developer.microsoft.com/blog/azure-canvases/"
  ],
  "metrics": [
    "Copilot usage metrics reference",
    "https://docs.github.com/en/copilot/reference/copilot-usage-metrics/copilot-usage-metrics"
  ],
  "otel": [
    "OpenTelemetry for agent monitoring",
    "https://docs.github.com/en/copilot/concepts/enterprise/opentelemetry"
  ],
  "dreaming": [
    "Copilot Dreaming",
    "https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-dreaming"
  ],
  "intelligence": [
    "Universe: Memory and Dreaming",
    "https://github.blog/changelog/2026-10-28-github-intelligence-puts-your-code-context-and-history-to-work/"
  ]
};

window.SLIDES = [
  {
    "id": "title",
    "section": "Opening",
    "title": "Customize Copilot\nfor your team",
    "subtitle": "How the VS Code team turns its own workflows into skills, plugins, and policy.",
    "notes": [
      "Harald + Ross. We customize Copilot for our own team every day; this talk is that work.",
      "One plugin carries a skill, tools, and a canvas, and it runs in VS Code, the CLI, and the App."
    ],
    "know": [],
    "sources": [
      "plugins",
      "review"
    ]
  },
  {
    "id": "demo-dogfooding",
    "section": "Opening",
    "demo": true,
    "title": "Two ways we dogfood.",
    "subtitle": "The same customizations that test our product: a browser skill for the web, a canvas for VS Code itself.",
    "beats": [
      "A browser skill clicks through a live web flow",
      "A canvas drives VS Code inside a microVM"
    ],
    "notes": [
      "Harald: browser skill clicks through a web flow.",
      "Ross: microVM canvas drives VS Code. Keep the back-and-forth playful and short.",
      "Hand off: \"Let's start simpler, with a PR description.\""
    ],
    "know": [],
    "sources": []
  },
  {
    "id": "toolkit",
    "section": "Opening",
    "title": "Five questions,\none customization toolkit.",
    "notes": [
      "Five questions, five kinds of customization. Point at the file that answers each.",
      "Most teams need two or three of these, so pick by problem."
    ],
    "know": [],
    "sources": [
      "overview",
      "plugins"
    ]
  },
  {
    "id": "one-investment",
    "section": "Opening",
    "title": "Build it once.\nRun it wherever Copilot does.",
    "notes": [
      "We build in VS Code and the App; the same plugin loads in the CLI, cloud sessions, and code review.",
      "Tease it here. The full picture comes after rollout."
    ],
    "know": [],
    "sources": [
      "plugins",
      "review"
    ]
  },
  {
    "id": "section-skills",
    "section": "Skills",
    "divider": 1,
    "title": "Skills",
    "subtitle": "Turn how your team works into reusable workflows.",
    "notes": [],
    "know": [],
    "sources": []
  },
  {
    "id": "guidance",
    "section": "Skills",
    "title": "Instructions explain how to work here.\nSkills explain how to do a kind of work.",
    "notes": [
      "AGENTS.md: how to work in this repo. Build commands, tests, rules. Loads on every request.",
      "A skill: how to do one job. Loads only when the task matches.",
      "Let Copilot draft both; edit what it gets wrong."
    ],
    "know": [],
    "sources": [
      "instructions",
      "skills"
    ]
  },
  {
    "id": "skill-anatomy",
    "section": "Skills",
    "title": "A skill is a folder\nwith a SKILL.md.",
    "notes": [
      "A folder with SKILL.md. Frontmatter: name and description. Body: the steps.",
      "The description is what Copilot reads to decide whether to load it. Write it for that moment.",
      "Skills come from repo or user folders, marketplaces, extensions, and (experimental) MCP servers."
    ],
    "know": [],
    "sources": [
      "skills",
      "plugins"
    ]
  },
  {
    "id": "skill-loading",
    "section": "Skills",
    "title": "Copilot picks it, or you call it.\nThen it loads in layers.",
    "notes": [
      "Two ways in: Copilot matches the description, or you type the slash command.",
      "Only name and description sit in context until a skill is picked. Then SKILL.md loads, then files as needed.",
      "user-invocable: false hides the command. disable-model-invocation: true makes it on-demand only."
    ],
    "know": [],
    "sources": [
      "skills"
    ]
  },
  {
    "id": "demo-author-skill",
    "section": "Repository readiness",
    "demo": true,
    "title": "Turn PR-writing experience\ninto a skill.",
    "subtitle": "The corrections you keep making in code review are the first draft of the skill.",
    "beats": [
      "Compare a polished description with a useful one",
      "Generate variants from examples and past corrections",
      "Run the chosen skill on a second change"
    ],
    "notes": [
      "Two PR descriptions for the same change: polished versus useful to a reviewer.",
      "Feed the agent good and bad examples plus the corrections we keep making. Pick the best variant.",
      "Run the chosen skill on a second change."
    ],
    "know": [],
    "sources": [
      "skills"
    ]
  },
  {
    "id": "skill-build",
    "section": "Skills",
    "title": "Build the skill with the agent,\nfrom work you already did.",
    "notes": [
      "Start from a real session: \"Make a skill from how we just did that.\"",
      "Give it examples and the review comments you keep repeating.",
      "Ask for variants, run them on the same task, keep the best, then trim."
    ],
    "know": [],
    "sources": [
      "skills",
      "evals"
    ]
  },
  {
    "id": "section-evals",
    "section": "Evals",
    "divider": 2,
    "title": "Evals",
    "subtitle": "Know whether a skill actually helps.",
    "notes": [],
    "know": [],
    "sources": []
  },
  {
    "id": "skill-value",
    "section": "Evals",
    "title": "Skills are engineering artifacts.\nThey need tests that keep running.",
    "notes": [
      "When you build a skill, test it on every model your team uses. A skill tuned for one model can fail on another.",
      "After it ships, the world around it moves: new models, harness updates, repo refactors, user feedback.",
      "Any of these can make a good skill worse. Evals catch the drop; you fix it and ship a new version.",
      "Same discipline as code: tests at creation, tests on every change, a version history."
    ],
    "know": [],
    "sources": [
      "evals"
    ]
  },
  {
    "id": "eval-anatomy",
    "section": "Evals",
    "title": "Write down what good means.\nThen run, fix, rerun.",
    "notes": [
      "Task, cases, expectations, configuration. Hold the configuration fixed so only the skill changes.",
      "The Evals view in VS Code lists project evals and each skill's evals, with results per run.",
      "Run, read one real failure, fix the skill, rerun the same cases.",
      "Works beyond code: an escalation summary with a judge grading tone and accuracy."
    ],
    "know": [],
    "sources": [
      "evals"
    ]
  },
  {
    "id": "section-plugins-and-marketplaces",
    "section": "Plugins and marketplaces",
    "divider": 3,
    "title": "Plugins and marketplaces",
    "subtitle": "Package it once. Give people a place to find it.",
    "notes": [],
    "know": [],
    "sources": []
  },
  {
    "id": "demo-marketplace",
    "section": "Plugins and marketplaces",
    "demo": true,
    "title": "Package it.\nBring evidence to the PR.",
    "subtitle": "Once other people depend on a skill, every change to it needs a reviewer and evidence.",
    "beats": [
      "Bundle the skill and add it to the marketplace",
      "Open a PR that changes the skill and its evals",
      "Read the CI report the way a maintainer would"
    ],
    "notes": [
      "Bundle the skill as a plugin and add it to marketplace.json.",
      "Open the PR that changes the skill and adds the eval case.",
      "Read the CI report as a maintainer: what failed, what changed, what the rerun shows."
    ],
    "know": [],
    "sources": [
      "starter",
      "ci"
    ]
  },
  {
    "id": "plugin-map",
    "section": "Plugins and marketplaces",
    "title": "Skills carry the method.\nPlugins deliver it.",
    "notes": [
      "A skill folder has no version or update path. A plugin adds both.",
      "Agent Skills and MCP go inside; the marketplace handles discover, install, update.",
      "All three are open standards. Agents, hooks, and canvases are Copilot additions."
    ],
    "know": [],
    "sources": [
      "skills",
      "agentPlugins",
      "plugins",
      "authoring",
      "canvas"
    ]
  },
  {
    "id": "plugin-anatomy",
    "section": "Plugins and marketplaces",
    "title": "Inside an Agent Plugin:\na portable core, Copilot extras.",
    "notes": [
      "plugin.json at the root names and versions the package.",
      "skills/ and mcp.json are portable. Other harnesses read them.",
      "Copilot extras live under com.github.copilot/.",
      "Use Agent Plugins v1. Older layouts still load in some clients."
    ],
    "know": [],
    "sources": [
      "agentPlugins",
      "authoring",
      "marketplaceRef",
      "cliPlugins"
    ]
  },
  {
    "id": "marketplace",
    "section": "Plugins and marketplaces",
    "title": "A marketplace is a repo\nyou ship like a release.",
    "notes": [
      "marketplace.json lists plugins. Identity is plugin@marketplace.",
      "Pin with ref or sha. Roll back by repointing.",
      "Run preview and GA marketplaces side by side. autoUpdate follows the pin."
    ],
    "know": [],
    "sources": [
      "marketplaceRef",
      "cliPlugins",
      "plugins"
    ]
  },
  {
    "id": "organize-plugins",
    "section": "Plugins and marketplaces",
    "title": "Hundreds of skills?\nKeep discovery close to the work.",
    "notes": [
      "Hundreds of skills in one list is noise. Keep the enabled set small.",
      "Find: per-practice marketplaces, a central catalog, or several per person.",
      "Govern: one reviewed marketplace, or a required core with team catalogs beside it. Pilots work in both."
    ],
    "know": [],
    "sources": [
      "marketplaceRef",
      "skills",
      "enterprisePlugins"
    ]
  },
  {
    "id": "maintainer",
    "section": "Plugins and marketplaces",
    "title": "Bring the evidence with the change.",
    "notes": [
      "Start from plugin-marketplace-starter; checks come built in.",
      "Review the failing case and the rerun before the prose.",
      "Model-free checks run on every PR. Behavioral evals run when owners approve. A human merges."
    ],
    "know": [],
    "sources": [
      "starter",
      "evals",
      "ci"
    ]
  },
  {
    "id": "section-rollout",
    "section": "Rollout",
    "divider": 4,
    "title": "Rollout",
    "subtitle": "From one repository, to the team, to the enterprise.",
    "notes": [],
    "know": [],
    "sources": []
  },
  {
    "id": "demo-rollout",
    "section": "Rollout",
    "demo": true,
    "title": "Customize the teammate's day.",
    "subtitle": "The same plugin reaches a new teammate three ways: through the repo, their Team, and enterprise policy.",
    "beats": [
      "The repo turns it on for anyone who opens it",
      "A Team default appears for a teammate in VS Code and the App",
      "Managed settings decide what is required or blocked"
    ],
    "notes": [
      "Repo: settings.json turns the plugin on for anyone who opens it.",
      "Team: pick a plugin on the Team page; show the prepared teammate already has it.",
      "Enterprise: managed settings next to it. End on the cross-Copilot reveal."
    ],
    "know": [],
    "sources": [
      "managed",
      "plugins"
    ]
  },
  {
    "id": "rollout-layers",
    "section": "Rollout",
    "title": "Available, default, required:\nthree decisions, three owners.",
    "notes": [
      "Available: in a marketplace. Default: on, with an opt-out. Required or blocked: policy.",
      "Different owner for each: maintainers, repo and Team owners, enterprise admins.",
      "Preview, one pilot Team, wider defaults, then require only if it must be universal."
    ],
    "know": [],
    "sources": [
      "plugins",
      "enterprisePlugins"
    ]
  },
  {
    "id": "repo-defaults",
    "section": "Rollout",
    "title": "Repository defaults:\nset up whoever works here.",
    "notes": [
      "One file names the marketplace and the plugins to turn on.",
      "Clone the repo, get the setup. The cloud agent reads the same file.",
      "Contributors can still turn it off locally."
    ],
    "know": [],
    "sources": [
      "plugins",
      "marketplaceRef"
    ]
  },
  {
    "id": "team-mechanics",
    "section": "Rollout",
    "title": "Team customizations:\ndefaults that follow the people.",
    "notes": [
      "Team page, Customize Copilot tab. Add a marketplace, then turn plugins on for direct members.",
      "Follows the person into every repo, or no repo at all.",
      "Child Teams don't inherit. Several Teams: you get the union. Arrives in about a day.",
      "A Team makes a ready pilot group."
    ],
    "know": [],
    "sources": []
  },
  {
    "id": "two-teams",
    "section": "Rollout",
    "title": "Three owners, two kinds of team.\nNo admin keys for every change.",
    "notes": [
      "Repo maintainers: defaults for the code.",
      "Org or Team maintainers: defaults for the people.",
      "Enterprise team: policy layered over the baseline. Curators can manage it by PR."
    ],
    "know": [],
    "sources": [
      "enterprisePlugins",
      "plugins"
    ]
  },
  {
    "id": "enterprise-enforce",
    "section": "Rollout",
    "title": "Managed settings: approve sources,\nrequire, block, keep it in plugins.",
    "notes": [
      "Sources: extraKnownMarketplaces adds; strictKnownMarketplaces restricts and turns off built-ins.",
      "enabledPlugins: true requires, false blocks. Required plugins can't be uninstalled.",
      "strictPluginOnlyCustomization: MCP servers and canvases must come from plugins. Pair it with source restrictions.",
      "If asked about tamper resistance, take it offline to a security review."
    ],
    "know": [],
    "sources": [
      "enterprisePlugins",
      "managed"
    ]
  },
  {
    "id": "policy-delivery",
    "section": "Rollout",
    "title": "How policy reaches\nevery client.",
    "notes": [
      "Server-managed (.github-private, about an hour), MDM, or files on disk.",
      "Only server-managed supports enterprise-team overrides.",
      "Plugin missing? New session, wait for refresh, check the account, check repo reach off VPN."
    ],
    "know": [],
    "sources": [
      "managed",
      "enterprisePlugins"
    ]
  },
  {
    "id": "manage-plugins",
    "section": "Rollout",
    "title": "Find, install, and manage\nplugins where you work.",
    "notes": [
      "Browse marketplaces, see what each plugin contains, install.",
      "Team and policy plugins are labeled. Required ones can't be uninstalled."
    ],
    "know": [],
    "sources": [
      "plugins",
      "managed"
    ]
  },
  {
    "id": "reuse",
    "section": "Rollout",
    "title": "Everything we built\nruns across Copilot.",
    "notes": [
      "Same plugin in VS Code, the CLI, the App, cloud sessions, and code review.",
      "Code review uses the repo's skills and MCP config.",
      "Skills and MCP work in other harnesses too. Canvases need VS Code or the App."
    ],
    "know": [],
    "sources": [
      "plugins",
      "review",
      "vscodeCanvas",
      "canvas"
    ]
  },
  {
    "id": "automations",
    "section": "Rollout",
    "title": "Customizations also run\nwhen nobody is typing.",
    "notes": [
      "Local: your machine, cron, host must stay on.",
      "Cloud personal: runs as you, bills you.",
      "Cloud shared: runs as Copilot, bills the org, survives the creator leaving, needs PR approval.",
      "Plugins can ship templates; installing one doesn't start a schedule."
    ],
    "know": [],
    "sources": [
      "vscodeAutomations",
      "ghAutomations",
      "authoring"
    ]
  },
  {
    "id": "section-connectors-and-canvases",
    "section": "Connectors and canvases",
    "divider": 5,
    "title": "Connectors and canvases",
    "subtitle": "Reach the systems your team uses. Build the interface the work needs.",
    "notes": [],
    "know": [],
    "sources": []
  },
  {
    "id": "demo-connectors",
    "section": "Connectors and canvases",
    "demo": true,
    "title": "Bring the tools into the task.",
    "subtitle": "A skill knows how your team works. Tools let Copilot check what is true right now.",
    "beats": [
      "Copilot pulls live issue and PR data through MCP",
      "Connect the service once with a Copilot Connector",
      "The skill decides what to do with the results"
    ],
    "notes": [
      "Ask a question that needs live issue and PR data.",
      "Connect the service once if it has a Connector.",
      "The skill decides what to do with the results."
    ],
    "know": [],
    "sources": [
      "connectorDocs"
    ]
  },
  {
    "id": "connectors",
    "section": "Connectors and canvases",
    "title": "MCP brings reach.\nConnectors remove the setup.",
    "notes": [
      "MCP gives Copilot tools from other systems: in mcp.json, settings, or a plugin.",
      "Connectors are GitHub-verified MCP servers. Connect once; no config file, no token.",
      "Copilot picks the right service even when you don't name it.",
      "If asked about IP: logic behind a remote MCP service stays on your servers."
    ],
    "know": [],
    "sources": [
      "connectorDocs",
      "connectors",
      "plugins"
    ]
  },
  {
    "id": "demo-triage",
    "section": "Connectors and canvases",
    "demo": true,
    "title": "Work with a team-triage canvas.",
    "subtitle": "Merge times, follow-up fixes, and files everyone keeps touching, in one view the team can sort and act on.",
    "beats": [
      "Ask a triage question and open the canvas",
      "Follow a card back to its issue or PR",
      "Open the same canvas in VS Code and the App"
    ],
    "notes": [
      "Ask a triage question; open the canvas.",
      "Follow a card back to its issue or PR.",
      "Open the same canvas in VS Code and the App. Give this real hands-on time."
    ],
    "know": [],
    "sources": [
      "vscodeCanvas",
      "canvas"
    ]
  },
  {
    "id": "canvas-anatomy",
    "section": "Connectors and canvases",
    "title": "How a canvas works:\ntools in the agent loop.",
    "notes": [
      "A canvas exposes its actions as tools. The agent calls them to show and update work.",
      "People click Fix or Explain, edit, or reorder. Those actions hand work back to the agent.",
      "Same artifact, both directions, no copy-paste through chat.",
      "Scaffold with /create-canvas. Repo scope travels with the code; user scope follows you."
    ],
    "know": [],
    "sources": [
      "canvas",
      "vscodeCanvas"
    ]
  },
  {
    "id": "canvas-products",
    "section": "Connectors and canvases",
    "title": "Deliver an interface\nwith your workflow.",
    "notes": [
      "GitHub Security: inspect a finding, hit Explain or Fix, Copilot works on it.",
      "Azure DevOps ships a planning canvas the same way.",
      "Your team can ship its own canvas in a plugin with its skill and tools."
    ],
    "know": [],
    "sources": [
      "canvas",
      "security",
      "securityExample",
      "azure",
      "vscodeCanvas"
    ]
  },
  {
    "id": "section-learning",
    "section": "Learning",
    "divider": 6,
    "title": "Learning",
    "subtitle": "Keep improving from real use.",
    "notes": [],
    "know": [],
    "sources": []
  },
  {
    "id": "metrics",
    "section": "Learning",
    "title": "See which customizations\nyour teams use.",
    "notes": [
      "Usage metrics name your own skills, agents, MCP servers, slash commands, and plugins. Top 25 per list.",
      "Covers CLI, App, SDK-based IDEs, and ACP once the usage-metrics policy is on. Per user, org, and enterprise.",
      "OTel sends full agent traces to your own endpoint for deeper analysis.",
      "Adoption from usage, quality from evals: together they tell an owner where to invest."
    ],
    "know": [],
    "sources": [
      "metrics",
      "otel",
      "managed"
    ]
  },
  {
    "id": "feedback-loop",
    "section": "Learning",
    "title": "Dreaming proposes changes.\nEvals checks the result.",
    "notes": [
      "A teammate's complaint or a Dreaming proposal becomes a change in the shared repo.",
      "Evals runs the same cases. A maintainer decides. A versioned update ships.",
      "Use feeds the next round."
    ],
    "know": [],
    "sources": [
      "dreaming",
      "evals",
      "ci",
      "marketplaceRef"
    ]
  },
  {
    "id": "dreaming-lesson",
    "section": "Learning",
    "title": "Why should the next session\nrediscover the same lesson?",
    "notes": [
      "Three sessions ran the wrong test command and got corrected.",
      "Dreaming notices the pattern and opens a PR to fix AGENTS.md, with the evidence.",
      "The team reviews a one-line diff instead of rediscovering it."
    ],
    "know": [],
    "sources": [
      "dreaming",
      "intelligence"
    ]
  },
  {
    "id": "dreaming-system",
    "section": "Learning",
    "title": "Let experience improve\nhow Copilot works with your team.",
    "notes": [
      "Inputs: agent sessions, repo context, review feedback.",
      "Outputs: memories updated automatically; skill and instruction changes as PRs; guidance for future reviews.",
      "It changes context. The model stays the same."
    ],
    "know": [],
    "sources": [
      "dreaming",
      "intelligence"
    ]
  },
  {
    "id": "close",
    "section": "Close",
    "title": "Start with the correction\nyou repeat most.",
    "notes": [
      "Recap the path: repo, skill, eval, plugin, marketplace, rollout, every client, learning.",
      "Ask: pick the correction you repeat most and make it a skill this week.",
      "Give it an owner."
    ],
    "know": [],
    "sources": []
  },
  {
    "id": "thanks",
    "section": "Close",
    "title": "Thank you",
    "notes": [
      "Point at the two featured sessions for the next stop.",
      "aka.ms/evals to try GitHub Copilot Evals."
    ],
    "know": [],
    "sources": []
  }
];
