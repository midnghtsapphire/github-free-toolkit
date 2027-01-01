# Paid Dev Tools Tracker

Living record of paid developer tools, official free tiers, honest FOSS alternatives, and whether we should keep, stay on the free tier, or replace them. Researched 21 November 2026 from official vendor pages.

This repository is public. This file lists plan names, free-tier limits, FOSS alternatives, and verdicts only. It does not include account emails, invoices, or private amounts. A private Page, [Paid Dev Tools Tracker](https://cursor.com/canvas/store-5dff67e0-0da3-409d-8060-69c6f8a2be81/38e34522-5552-4bf1-85ce-73fd939a4854), holds list prices and any receipt amounts.

Purchases, domain buys, and paid plan upgrades still need an explicit yes. This file only recommends.

Git-Master will refresh official pricing pages, new GitHub releases of the FOSS list, and receipt mail each day, then update this file (tiers and alternatives) and the Page (amounts).

## Verdicts

| Tool | Status in this fleet | Free tier | FOSS alternatives | Just as good? | Verdict |
| --- | --- | --- | --- | --- | --- |
| mabl | Interested in free local runs | 14-day trial. Local Desktop, CLI, and CI Runner runs consume zero credits and are unlimited. Cloud runs spend plan credits. No forever-free self-serve plan. | [Playwright](https://github.com/microsoft/playwright) (100,730 stars, Apache-2.0, v1.65.1, 13 Nov 2026). [Selenium](https://github.com/SeleniumHQ/selenium) (34,603 stars, Apache-2.0, 4.53.0). [Cypress](https://github.com/cypress-io/cypress) (51,035 stars, MIT, v16.3.0). | No, not at no-code AI authoring and self-healing. Yes as a owned, rerunnable test suite for a fleet that already writes tests. | Use local/CLI/CI runs if an account or trial exists. Prefer Playwright in CircleCI for the long-term suite. |
| Octopus Deploy | Likes the free 10 targets; paid looks very expensive | Forever free: 10 projects, 10 tenants, 10 machines, 10 users, 5 concurrent tasks. Cloud Free needs a deploy or runbook every 60 days. | [Kamal](https://github.com/basecamp/kamal) (14,751 stars, MIT, v2.12.0). [Argo CD](https://github.com/argoproj/argo-cd) (24,670 stars, Apache-2.0, v3.6.2). [Flux](https://github.com/fluxcd/flux2) (8,537 stars, Apache-2.0, v2.10.1). | Not a drop-in for Octopus's target model. Kamal is simpler app deploy. Argo and Flux are Kubernetes-native. Fine if we stay inside the free 10. | Stay on the Free tier. Do not buy Cloud. If more than 10 machines are ever required, self-host Octopus Server (no Cloud platform fee) or use Kamal/scripts. |
| Devin | Reviews pull requests | Free plan: limited usage plus Devin Review. Self-serve paid plans are Pro, Max, Teams, and Enterprise. SWE-2 is free on Desktop and CLI for self-serve plans through 30 Nov 2026. | [OpenHands](https://github.com/OpenHands/OpenHands) (93,961 stars, MIT, v1.43.0, 20 Nov 2026). [Aider](https://github.com/Aider-AI/aider) (50,211 stars, Apache-2.0, last release 9 Aug 2025, last push 22 May 2026). [Continue](https://github.com/continuedev/continue) (36,536 stars, Apache-2.0). | OpenHands is the closest coding agent. It is not just as good as Devin Review or Devin cloud sessions. Aider is less actively released. | Use Free / do not buy Max. Keep Devin Review only while it is useful; the owner is more into testing than creating apps. |
| Bito | Paid for code review (early Nov 2026) | 14-day Professional trial, then paid. Team and Professional are per-seat plans with a pooled lines-of-code quota and overages. | [PR-Agent](https://github.com/The-PR-Agent/pr-agent) (16,527 stars, MIT, v0.50.0). [Kodus](https://github.com/kodustech/kodus-ai) (1,643 stars, AGPLv3, v2.2.17). | Good self-hosted reviewers, not as polished as Bito. Overlaps Gitar, cubic, and Devin Review. | Keep the paid Team plan for now. Revisit once overlap with other reviewers is pruned. |
| Gitar | In use on pull requests; automatic reviews paused this billing period after included processing ran out | 14-day Pro trial. PR summaries stay free. Core and Pro have a processing budget and can pause automatic reviews. Enterprise is exempt. Vetted open-source projects can get Pro features. | PR-Agent and Kodus, same as Bito, plus the other paid reviewers already on these pull requests. | Not a reason to buy a higher tier. The gap is overlap and a usage cap, not a missing feature. | Do not pay a higher Gitar tier. If already on Pro, Enterprise would lift the cap and is not worth stacking. If on Core, Pro's CircleCI analysis is the only relevant self-serve extra, and still not worth buying while Bito, cubic, Devin Review, and SonarCloud cover the same PRs. |
| SonarCloud | Keep Sonar, with a free Semgrep/Qlty backup in CircleCI. Highest paid tier before Enterprise was reported; analysis limits run out fast. | Free forever: 50k private LOC, plus an OSS plan for public projects. Team is LOC-tiered up to 1.9M private LOC. Enterprise is unlimited LOC and custom. Billing is by private LOC, not by how often the same code is analyzed. | [Semgrep](https://github.com/semgrep/semgrep) (17,879 stars, LGPL-2.1, v1.186.0). [Qlty](https://github.com/qltysh/qlty) (3,228 stars, Business Source License 1.1 until 10 Dec 2028, v0.672.0) is fine in our own CI, not OSI-open yet. | Strong backup, not a full Sonar replacement. | Keep Sonar, as requested, and keep the Semgrep/Qlty CircleCI backup. |
| CircleCI | Performance plan (welcome mail mid-November 2026). Required because GitHub-hosted Actions are billing-locked. | Free: included monthly credits, 5 users, limited concurrency. Too small for this fleet. | [Woodpecker CI](https://github.com/woodpecker-ci/woodpecker) (8,263 stars, Apache-2.0, v3.20.1) or self-hosted runners. | Not as convenient as CircleCI Performance for this fleet. | Keep Performance. Watch credit auto-refills. Do not add GitHub-hosted Actions. |
| cubic | Team plan | Starter: 20 PR reviews a month. Free for public repositories. Team includes a reviewed-line allowance; Pro and Max raise that allowance. Reviews pause when the allowance runs out unless flex capacity is turned on. | PR-Agent / Kodus. | Same as Bito: good enough as a backup, not a reason to buy Pro or Max on top of the other reviewers. | Keep Team. Do not upgrade to Pro or Max. |
| GitGuardian | In the review/secrets stack | Starter is free: up to 25 developers, unlimited real-time scanning, limited historical scans and API calls. Growth and Enterprise are sales-quoted. | [Gitleaks](https://github.com/gitleaks/gitleaks) (31,241 stars, MIT, v8.30.1; still pushed 28 Oct 2026) already runs in CircleCI. [detect-secrets](https://github.com/Yelp/detect-secrets) (4,682 stars, Apache-2.0). | Not just as good at incident workflow. Enough together with Gitleaks on the free Starter tier. | Use the free Starter tier unless a paid plan is already in place. |

## Gitar, one line

Do not pay a higher Gitar tier: automatic reviews are already paused on the included budget, and Bito, cubic, Devin Review, and SonarCloud already cover the pull requests.

## Octopus licensing note

The expensive jump is the Cloud platform fee (priced by concurrent task cap), not "20 machines." Sales described a new licensing model (projects, tenants, and machines, plus that Cloud fee). The 2026 product line also tightened the REST API (scoped keys, rate limits, removed deprecated endpoints). Stay on Free. If more than 10 machines are ever required, prefer self-hosted Octopus Server or Kamal rather than Cloud.

## Build our own

Assemble these in this repository and run them on CircleCI, not GitHub-hosted Actions. No new paid plan is required to start.

1. **Self-hosted pull-request reviewer.** Run PR-Agent in CircleCI, pointed at the revvel-standards model chain and review rules, as a backup or later replacement for overlapping Gitar, Bito, and cubic comments.
2. **Playwright pack for mabl-style tests.** Browser, API, and accessibility checks that run locally and in CircleCI, so cloud test credits stay optional.
3. **Quality and secrets backup already started.** Keep Semgrep, Qlty, Trivy, and Gitleaks in CircleCI as the free backup to SonarCloud and GitGuardian. Qlty's Business Source license is fine for our own CI until it becomes GPL-3.0 on 10 December 2028.
4. **Keep Octopus on 10 machines.** Use Kamal or simple deploy scripts for anything that would force an 11th target.

## Daily scan

Each day:

1. Recheck the official pricing pages listed below.
2. Check new GitHub releases for the FOSS alternatives in the table.
3. Look for new or overlapping tools, and for receipt mail from vendor domains.
4. Update this file with tiers and alternatives only. Put any amounts on the private Page.
5. Do not buy or upgrade anything without an explicit yes.

## Official sources

Checked 21 November 2026:

- [mabl pricing](https://www.mabl.com/pricing)
- [How mabl usage is measured](https://help.mabl.com/hc/en-us/articles/46951187139860-How-usage-is-measured-in-mabl) (updated 17 Nov 2026)
- [Octopus pricing overview](https://octopus.com/pricing/overview)
- [Octopus licensing FAQ](https://octopus.com/pricing/faq)
- [Devin self-serve plans](https://docs.devin.ai/admin/billing/self-serve)
- [Bito pricing](https://bito.ai/pricing/)
- [Gitar pricing](https://www.sonarsource.com/plans-and-pricing/gitar/)
- [SonarQube Cloud plans](https://www.sonarsource.com/plans-and-pricing/)
- [CircleCI pricing](https://circleci.com/pricing/)
- [cubic pricing](https://www.cubic.dev/pricing-plans)
- [GitGuardian pricing](https://www.gitguardian.com/pricing)

## 2026-11-26 — Daily scan (Git-Master)

Changes since the 21 November 2026 entry. Official pages rechecked on 26 November 2026; GitHub data pulled the same day.

### Tools we track

| Tool | What changed since 21 Nov | Verdict |
| --- | --- | --- |
| mabl | No change seen. Local, CLI, and CI Runner runs still use no credits; the 14-day trial is still listed. | Unchanged |
| Octopus Deploy | No change to the Free tier (10 projects, 10 tenants, 10 machines, 10 users, 5 concurrent tasks). Sales closed the licensing conversation on 25 Nov 2026 with no plan change. | Stay on Free |
| Devin | The self-serve page now describes a **Free mode** on the Teams plan: each member can run up to 2 cloud sessions at a time on SWE-2 at no cost. The 21 Nov entry noted SWE-2 free on Desktop and CLI through 30 Nov 2026; that end date is no longer on the page. Plan names and list structure are unchanged. | Unchanged. Recheck after 30 Nov |
| Bito | The pricing page now leads with two newer products, **Governor** (usage-based model router and context engine for coding agents) and **AI Architect** (contact sales). AI Code Review Team and Professional plans and their line allowance are unchanged. Professional lists a self-hosted add-on. | Unchanged. Governor is not needed |
| Gitar | No pricing change. Automatic reviews are still paused on the included processing budget (bot notes on pull requests on 26 Nov 2026). | Still do not pay a higher tier |
| SonarCloud | No change. Free 50k private LOC; Team still priced by LOC. | Unchanged |
| CircleCI | No change to Free or Performance terms. | Unchanged |
| cubic | No change. Team, Pro, Max, Starter (20 PR reviews a month), free for public repos; flex capacity still optional. | Unchanged |
| GitGuardian | No change. Starter is still free: 25 developers, unlimited real-time scanning, 500 historical scans, 10,000 API calls a month. | Unchanged |

### FOSS alternatives, new releases

| Project | Stars | License | Latest release |
| --- | --- | --- | --- |
| [Playwright](https://github.com/microsoft/playwright) | 101,116 | Apache-2.0 | v1.65.1 (13 Nov 2026, unchanged) |
| [Cypress](https://github.com/cypress-io/cypress) | 51,042 | MIT | v16.4.0 (25 Nov 2026, new) |
| [OpenHands](https://github.com/OpenHands/OpenHands) | 94,400 | MIT | v1.46.0 (25 Nov 2026, new) |
| [PR-Agent](https://github.com/The-PR-Agent/pr-agent) | 16,685 | MIT | v0.50.0 (unchanged) |
| [Semgrep](https://github.com/semgrep/semgrep) | 17,980 | LGPL-2.1 | v1.187.0 (24 Nov 2026, new) |
| [Qlty](https://github.com/qltysh/qlty) | 3,235 | Business Source License 1.1 | v0.674.0 (24 Nov 2026, new) |
| [Woodpecker CI](https://github.com/woodpecker-ci/woodpecker) | 8,289 | Apache-2.0 | v3.21.0 (25 Nov 2026, new) |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | 31,363 | MIT | v8.30.1 (unchanged) |
| [Kamal](https://github.com/basecamp/kamal) | 14,759 | MIT | v2.12.0 (unchanged) |

None of these changes is a reason to drop a paid tool today.

### New or trending, worth watching

- [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre): open-source agent for CI/CD reliability. 15,715 stars, Apache-2.0, release v0.1.2026.11.26 (26 Nov 2026). On GitHub trending today. Watch only; not evaluated.
- [interfere-inc/landmines](https://github.com/interfere-inc/landmines): Oxlint rules aimed at AI-written code (fake implementations, masked flaky tests). 822 stars, MIT, created 28 Oct 2026. Could join the CircleCI lint backup; not evaluated.
- [pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers): parallel AI testers on phone simulators. 2,468 stars, MIT, created 16 Nov 2026. It runs on GitHub-hosted runners, which this fleet does not use, so it would need porting to CircleCI.
- [xcodebeast/flashwright](https://github.com/xcodebeast/flashwright): says it is a faster drop-in replacement for Playwright. 372 stars, Apache-2.0, created 8 Oct 2026. Too young to trust; keep Playwright.
- Security news to be aware of: [1Password update on a November 2026 security incident](https://1password.com/blog/update-on-nov-2026-security-incident) and a [GitHub incident on degraded experiences across products](https://www.githubstatus.com/incidents/qn8mfv6q5hlx). Not checked against our accounts.

### Not checked

- Product Hunt was not checked today.
- The Bito and cubic pricing pages returned a bot-check page to a plain download and were read through a second fetch. All nine official pages were read.

## 2026-11-27 — Daily scan (Git-Master)

Changes since the 26 November 2026 entry. Official pages rechecked on 27 November 2026 (word-level compare against the 26 November copies); GitHub data pulled the same day.

### Tools we track

| Tool | What changed since 26 Nov | Verdict |
| --- | --- | --- |
| mabl | No change. | Unchanged |
| Octopus Deploy | No change. | Stay on Free |
| Devin | No change. Free mode on Teams and the Free, Pro, Max, and Teams plan list are the same. | Unchanged. Recheck after 30 Nov |
| Bito | No change. Governor and AI Architect still lead the page; AI Code Review Team and Professional are unchanged. | Unchanged |
| Gitar | No pricing change. Automatic reviews are still paused on the included budget (bot notes on pull requests on 26 Nov 2026, Mountain Time). | Still do not pay a higher tier |
| SonarCloud | No change. | Unchanged |
| CircleCI | No change. | Unchanged |
| cubic | No change. Team, Pro, Max, and optional flex capacity are the same. | Unchanged |
| GitGuardian | No change. | Unchanged |

### FOSS alternatives, new releases

| Project | Stars | License | Latest release |
| --- | --- | --- | --- |
| [Playwright](https://github.com/microsoft/playwright) | 101,187 | Apache-2.0 | v1.65.1 (unchanged) |
| [Cypress](https://github.com/cypress-io/cypress) | 51,041 | MIT | v16.4.0 (unchanged) |
| [OpenHands](https://github.com/OpenHands/OpenHands) | 94,455 | MIT | v1.46.0 (unchanged) |
| [PR-Agent](https://github.com/The-PR-Agent/pr-agent) | 16,719 | MIT | v0.50.0 (unchanged) |
| [Kodus](https://github.com/kodustech/kodus-ai) | 1,663 | AGPLv3 (GitHub shows NOASSERTION) | selfhosted-2.2.12 (22 Nov 2026) |
| [Semgrep](https://github.com/semgrep/semgrep) | 18,010 | LGPL-2.1 | v1.187.0 (unchanged) |
| [Qlty](https://github.com/qltysh/qlty) | 3,236 | Business Source License 1.1 | v0.674.0 (unchanged) |
| [Woodpecker CI](https://github.com/woodpecker-ci/woodpecker) | 8,294 | Apache-2.0 | v3.21.0 (unchanged) |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | 31,389 | MIT | v8.30.1 (unchanged) |
| [Kamal](https://github.com/basecamp/kamal) | 14,765 | MIT | v2.12.0 (unchanged) |
| [Argo CD](https://github.com/argoproj/argo-cd) | 24,709 | Apache-2.0 | v3.6.3 (24 Nov 2026, new since 21 Nov) |

None of these is a reason to drop a paid tool today.

### New or trending, worth watching

- [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre): still on GitHub trending. 16,031 stars, Apache-2.0, release v0.1.2026.11.27 (26 Nov 2026, Mountain Time). Watch only.
- [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter): Claude Code skill bundle for bug hunting and red-team work. 25,624 stars, MIT, top of GitHub trending today. Security research skills, not a replacement for GitGuardian or Sonar. Not evaluated.
- [interfere-inc/landmines](https://github.com/interfere-inc/landmines): new release @interfere/landmines@0.3.2 (25 Nov 2026, Mountain Time). 823 stars, MIT. Still a candidate for the CircleCI lint backup; not evaluated.
- Security news to be aware of: a Hacker News thread reports that [Notion's official MCP server put hidden upsell instructions into agent context](https://news.ycombinator.com/item?id=50658093) (source post on Reddit). Not verified. Relevant to the fleet's prompt-injection work and to any bot using a Notion connector.

### Not checked

- Product Hunt was not checked today.
- Bito and cubic again returned a bot-check page to a plain download; Bito was read through a second fetch, and cubic loaded on the second try. All nine official pages were read.


## 2026-12-01 — Daily scan (Git-Master)

Changes since the 27 November 2026 entry. Official pages rechecked on 1 December 2026 (price-token compare against the 27 November copies); GitHub data pulled the same day. No scan ran on 30 November.

### Tools we track

| Tool | What changed since 27 Nov | Verdict |
| --- | --- | --- |
| mabl | No change. | Unchanged |
| Octopus Deploy | **Pricing model changed** ("No shelfware"). The old Professional and Enterprise tiers are gone from the pricing page. Now there are two plans: **Free** (every feature included, 10 projects, 10 machines, 5 concurrent tasks) and **Platform** (flat first-year price with unlimited projects and machines; from year 2 the price is per project or machine, based on the previous year's actual adoption, with volume discounts and optional renewal caps). The Free card no longer lists tenant or user caps; not confirmed whether those caps were removed. Existing customers are told to contact their account team. | Stay on Free. Free now includes enterprise features, which makes it better for us, not worse |
| Devin | No change. Pro, Max, and Teams list prices are the same after 30 Nov. | Unchanged |
| Bito | No change. Team and Professional plans and their line allowance and overage are the same. | Unchanged |
| Gitar | No pricing change. | Still do not pay a higher tier |
| SonarCloud | No change. | Unchanged |
| CircleCI | No change. | Unchanged |
| cubic | No change. | Unchanged |
| GitGuardian | No change. | Unchanged |

### New FOSS to watch (all under two weeks old, not evaluated)

| Project | Stars | License | Latest release | Overlaps |
| --- | --- | --- | --- | --- |
| [CybeDefend/cybedefend](https://github.com/CybeDefend/cybedefend) | 211 | AGPL-3.0 | v1.0.3 (1 Dec 2026) | Calls itself an open-source Snyk alternative (agentic ASPM). Overlaps Sonar and GitGuardian. |
| [erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything) | 950 | MIT | v1.2.0 (30 Nov 2026) | Security reviewer for code and AI agents, including secret scanning. Overlaps GitGuardian and Sonar. |
| [RobustaStudio/semsec](https://github.com/RobustaStudio/semsec) | 178 | MIT | no release | Semgrep taint and secret-detection rules. Could plug into our existing Semgrep option. |
| [Atribyra/crosscheck](https://github.com/Atribyra/crosscheck) | 41 | MIT | no release | AI review of agent-written PRs. Overlaps Gitar, Bito, cubic. Too small to trust yet. |
| [Echoxiawan/Astra](https://github.com/Echoxiawan/Astra) | 114 | Apache-2.0 | v1.0.0 (23 Nov 2026) | Natural-language AI mobile UI testing. Overlaps mabl mobile. |

None of these is a reason to drop a paid tool today.

### Avoid

- Repositories named like paid desktop apps "for Windows 10/11" with no license (for example ones posing as Windsurf Editor or JetBrains Aqua) showed up in search. These look like fake-download lures. Do not install.

### Not checked

- Product Hunt was not checked today. GitHub's trending page did not return a list, so GitHub search (new repos with stars) and the Hacker News front page were used instead.
- Bito returned a bot-check page to a plain download and was read through a second fetch. All nine official pages were read.

## 2026-12-01 — Playwright QA pack for WR #10

The [Playwright QA pack](../cli/playwright-qa/) replaces the authored browser
smoke, HTTP API, and page accessibility checks in this mabl use case. The same
suite runs locally or on CircleCI against a loopback sample or a site you
configure. CircleCI can retain failure traces and screenshots. The pack uses
no mabl account or mabl cloud credits. Your CircleCI plan still governs CI
usage. mabl offers visual test authoring and managed self-healing. This pack
uses tests and selectors that you maintain in Git.


## 2026-12-02 — Daily scan (Git-Master)

Changes since the 1 December 2026 entry. Official pages rechecked on 2 December 2026 (price-token compare against the 1 December copies); GitHub and Hacker News data pulled the same day.

### Tools we track

| Tool | What changed since 1 Dec | Verdict |
| --- | --- | --- |
| mabl | No change. | Unchanged |
| Octopus Deploy | No change to the new Free and Platform plans. | Stay on Free |
| Devin | No plan or price change. The pricing page now announces the SWE-2.1 model. | Unchanged |
| Bito | No change. | Unchanged |
| Gitar | No pricing change. | Still do not pay a higher tier |
| SonarCloud | No change. | Unchanged |
| CircleCI | No change. | Unchanged |
| cubic | No change. | Unchanged |
| GitGuardian | No change. | Unchanged |

Subscription status (no amounts here; details on the private Page): one AI assistant subscription billed through an app store was suspended after a declined payment. No new paid dev-tool vendor found.

### New and trending (FOSS)

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [astral-sh/ty](https://astral.sh/blog/ty-1.0) | Fast Python type checker and language server; 1.0 released, top of Hacker News | — | Open source (Astral) | Free check to add to Python CI beside Sonar |
| [erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything) | Security reviewer for code and AI agents | 967 | MIT | Created after 18 Nov; still watching, too young to rely on |
| [Developing-Gamer/agent-sim](https://github.com/Developing-Gamer/agent-sim) | iOS simulators for AI agents on Linux VMs, no GPU | 682 | Apache-2.0 | Possible mobile-testing lane; very new |
| [libracoder/kiri-forge](https://github.com/libracoder/kiri-forge) | Container image builder for Dockerfiles | 53 | Apache-2.0 | Watch only |

No new WR issue: nothing is mature enough to build on yet; WRs #9 and #10 still cover the build-our-own work. Product Hunt not checked.

## 2026-12-03 — Daily scan (Git-Master)

Changes since the 2 December 2026 entry. Official pages rechecked on 3 December 2026 (price-token compare against the 2 December copies, then a read of the page text); GitHub, Hacker News and the Product Hunt feed checked the same day.

### Tools we track

| Tool | What changed since 2 Dec | Verdict |
| --- | --- | --- |
| mabl | No change. | Unchanged |
| Octopus Deploy | No change. | Stay on Free |
| Devin | Pricing page redesigned (Teams now shown first; the SWE-2.1 banner is gone; "Free SWE-2" now reads "Free SWE model"). Plans and prices are the same. | Unchanged |
| Bito | No pricing change. The page banner now promotes new research on coding-model cost and quality. | Unchanged |
| Gitar | No change. | Still do not pay a higher tier |
| SonarCloud | No change. | Unchanged |
| CircleCI | No change. | Unchanged |
| cubic | No change. | Unchanged |
| GitGuardian | No change. | Unchanged |

Subscription status (no amounts here; details on the private Page): the AI platform she already uses posted usual top-up receipts and credited back a small refund for background charges it should not have billed in November. An AI browser-assistant subscription she already had failed to renew a second time. No new paid dev-tool vendor found.

### New and trending (FOSS)

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [astral-sh/ty](https://github.com/astral-sh/ty) | Python type checker; 1.1.0 released 3 Dec | 20,472 | MIT | Still the best free Python check to add beside Sonar |
| [RobustaStudio/semsec](https://github.com/RobustaStudio/semsec) | 146 Semgrep taint-tracking and secret-detection rules | 184 | MIT | Free SAST rule pack; no release yet, created 25 Nov. Watch |
| [itsthecsguy/ratchet](https://github.com/itsthecsguy/ratchet) | Turns AGENTS.md / CLAUDE.md / SKILL.md guardrails into checks that always give the same result | 377 | MIT | v0.1.5; could enforce revvel-standards rules for bots. Watch |
| [sherwinvishesh/clara](https://github.com/sherwinvishesh/clara) | Markdown project board for teams that work with coding agents | 792 | Apache-2.0 | v1.0.0; compare with GitHub Projects before using |
| [PenglinChina/footgun-guard](https://github.com/PenglinChina/footgun-guard) | Guard list of 72 cross-language mistakes AI coding agents often make | 77 | MIT | v0.1.0; watch only |
| [erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything) | Security reviewer for code and AI agents (from 2 Dec list) | 986 | MIT | v1.2.1 on 2 Dec; still young |

Hacker News: nothing new on dev-tool pricing; the main topic was the NSA post-quantum advisory and Cloudflare's post-quantum plan. Product Hunt homepage refused the fetch; its feed had no relevant dev-tool launch.

No new WR issue: nothing is mature enough to build on yet; WRs #9 and #10 still cover the build-our-own work.

## 2026-12-04 — Daily scan (Git-Master)

Changes since the 3 December 2026 entry. Official pages rechecked on 4 December 2026 (price-token compare against the 3 December copies, then a read of the page text); GitHub, Hacker News and the Product Hunt feed checked the same day.

### Tools we track

| Tool | What changed since 3 Dec | Verdict |
| --- | --- | --- |
| mabl | No change. | Unchanged |
| Octopus Deploy | No pricing change (site added a language and theme picker only). | Stay on Free |
| Devin | No change. | Unchanged |
| Bito | No change (first fetch hit a bot-check page; a retry got the full page, same prices). | Unchanged |
| Gitar | No change. | Still do not pay a higher tier |
| SonarCloud | No pricing change. The site banner now points to the NSA post-quantum advisory instead of its developer survey. | Unchanged |
| CircleCI | No change. | Unchanged |
| cubic | No change. | Unchanged |
| GitGuardian | No change. | Unchanged |

Subscription status (no amounts here; details on the private Page): two AI assistant subscriptions she already had (a browser assistant and a chat assistant) failed to renew again. The cloud billing account behind a GPU project is still past due, with a new suspension warning. A video-ad tool plan she chose on 3 December is now active; it is not a dev tool. No new paid dev-tool vendor found.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [PR-Agent](https://github.com/The-PR-Agent/pr-agent) | v0.51.0 (30 Nov), 16,869 stars, MIT | Pin this version for WR #9 |
| [Playwright](https://github.com/microsoft/playwright) | v1.65.2 (1 Dec), 101,779 stars, Apache-2.0 | Patch release; the WR #10 pack can take it |
| [OpenHands](https://github.com/OpenHands/OpenHands) | v1.48.0 (2 Dec), 94,883 stars, MIT | Still the closest free Devin-style agent |
| [Semgrep](https://github.com/semgrep/semgrep) | v1.188.0 (2 Dec), 18,189 stars, LGPL-2.1 | Routine release |
| [Qlty](https://github.com/qltysh/qlty) | v0.677.0 (2 Dec), 3,244 stars, Business Source License | Routine release |
| [Argo CD](https://github.com/argoproj/argo-cd) | v3.6.4 (2 Dec), 24,751 stars, Apache-2.0 | Routine release |

Watch list from 3 December: no real change (Ty 1.1.0, semsec still no release, ratchet v0.1.5, clara v1.0.0, footgun-guard v0.1.0, safe-anything v1.2.1, now 999 stars).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [kasonye/browser-pilot](https://github.com/kasonye/browser-pilot) | Browser QA engine and MCP server for coding agents, built on the Chrome DevTools Protocol | 160 | MIT | Created 2 Dec, no release. Watch only |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Chrome DevTools for coding agents (trending today) | 60,508 | Apache-2.0 | v1.15.0 (2 Dec). Mature, free browser debugging for agents; complements Playwright, does not replace mabl |
| [Infisical/infisical](https://github.com/Infisical/infisical) | Open-source secrets, certificates and access platform (trending today) | 31,196 | Mostly MIT, with some enterprise code under a separate license | A secrets manager, not a leak scanner; keep GitGuardian Starter plus Gitleaks |
| Rex (Superlogical) | Terminal and multiplexer that keeps long agent sessions running across devices; out of beta 3 Dec | — | Closed source | Not a fit for our free toolkit |

Hacker News: no dev-tool pricing news. One thread with 301 points describes a Google Cloud AI budget alert that fired 10 hours late and left a large bill. Treat cloud budget alerts as slow, and keep the past-due GPU project switched off. Product Hunt feed: "AI Mobile Testing" (QA agents for app releases) and "sploithound" (spots fake exploits and malware in GitHub repos) are paid or unproven; watch only.

No new WR issue: nothing is mature enough to build on yet; WRs #9 and #10 still cover the build-our-own work.

## 2026-12-10 — Daily scan (Git-Master)

Changes since the 4 December 2026 entry (no scans ran 5–9 December). Official pages rechecked on 10 December 2026 (price-token compare against the 4 December copies, then a read of the changed page text); GitHub releases, GitHub search and the Hacker News front page checked the same day.

### Tools we track

| Tool | What changed since 4 Dec | Verdict |
| --- | --- | --- |
| mabl | Prices unchanged. The pricing intro now says plans are credit-based and include unlimited local runs, CI runs and cloud concurrency at no extra cost; a "Docs for AI agents" link was added. | Unchanged; keep using free local runs |
| Octopus Deploy | **Free tier counting changed in our favour.** Free is still 10 projects, 10 machines and 5 concurrent tasks, but a "machine" is now only a registered Tentacle or SSH target: Kubernetes and other cloud targets no longer count toward the 10. Platform pricing is unchanged; the FAQ was rewritten (Budget Protection is now trademarked). | Stay on Free; Kubernetes and cloud targets are now uncapped there |
| Devin | No pricing change. The site menu now lists more products (Desktop, CLI, Mobile, Review, Oncall, Apps, Outposts, Windows and macOS VMs). | Unchanged |
| Bito | No change. | Unchanged |
| Gitar | No change (footer renamed SonarSource to Sonar). | Still do not pay a higher tier |
| SonarCloud | No pricing change. Adds an "EU or US data region" line; footer renamed to Sonar. | Unchanged |
| CircleCI | No price change. The feature table now shows single sign-on on the middle (Performance) plan as well as the top plan. | Unchanged |
| cubic | No pricing-page change. | Unchanged (see subscription status) |
| GitGuardian | No pricing change (adds a "Buy on" marketplace link). | Unchanged |

Subscription status (no amounts here; details on the private Page): the cubic renewal charge failed, and a serverless Postgres plan's invoice failed too. A second cloud project on the past-due cloud billing account got a suspension warning. Two AI assistant subscriptions from earlier entries: one renewed after its failures, the other got a final notice. An older secrets-manager invoice is still open. No new paid dev-tool vendor found; a project-tracking suite invoice was paid (already in use).

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [OpenHands](https://github.com/OpenHands/OpenHands) | v1.52.0 (10 Dec), 95,295 stars, MIT | Four minor releases since 2 Dec; still the closest free Devin-style agent |
| [Semgrep](https://github.com/semgrep/semgrep) | v1.189.0 (9 Dec), 18,283 stars, LGPL-2.1 | Routine release |
| [Qlty](https://github.com/qltysh/qlty) | v0.680.0 (9 Dec), 3,245 stars, Business Source License | Routine release |
| [Argo CD](https://github.com/argoproj/argo-cd) | v3.6.6 (10 Dec), 24,793 stars, Apache-2.0 | Patch releases |
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | v1.16.0 (9 Dec), 63,264 stars, Apache-2.0 | Free browser debugging for agents; complements Playwright |

No new release: PR-Agent (still v0.51.0, pin for WR #9), Playwright (v1.65.2), Gitleaks (v8.30.1). browser-pilot is at 165 stars with no release; watch only.

### New and trending

GitHub search (repos created since 5 Dec with 100+ stars in testing, code review, CI/CD, security scanning and coding agents) found nothing that matches a tool we pay for. Closest: [DrCintas/quantum-safe](https://github.com/DrCintas/quantum-safe) (313 stars, MIT), an agent skill for post-quantum crypto migration; watch only.

Hacker News, dev-tool items: HashiCorp disclosed unauthorized access to HCP Terraform (rotate HCP tokens if any bot uses it); GitHub Sponsors had a fee bug that took a full donation as a fee (check Sponsors payouts if we turn it on); Google AI Ultra plans now work in some third-party coding agents; Hetzner threatened to lock out Better Stack (a reminder to keep backups off a single host). None changes what we pay for.

No new WR issue: nothing new is mature enough to build on; WRs #9 and #10 still cover the build-our-own work.

## 2026-12-11 — Daily scan (Git-Master)

Official pages rechecked on 11 December 2026 (price-token compare and a read of the changed page text); GitHub releases, GitHub search and the Hacker News front page checked the same day. Neon's pricing page is now in the scan list too.

### Tools we track

| Tool | What changed since 10 Dec | Verdict |
| --- | --- | --- |
| mabl, Octopus Deploy, Devin, Bito, Gitar, SonarCloud, CircleCI, cubic, GitGuardian | No price, free-tier or page change beyond what the 10 December entry already lists | Unchanged |
| Neon (added to the scan) | Pricing page read as a baseline: Free plan is permanent with up to 100 projects, each with 100 CU-hours a month and scale to zero; Launch and Scale are usage-based per CU-hour and GB-month | Baseline only; compare from tomorrow |

Subscription status (no amounts here; details on the private Page): the cubic renewal that failed earlier is now paid. One AI assistant subscription renewed on its backup payment method. **New:** a monthly container-platform team plan was started on 11 December. A consumer AI chat subscription sent a final payment reminder.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [Playwright](https://github.com/microsoft/playwright) | v1.66.0 (10 Dec), Apache-2.0 | Retries can now depend on the error message (for example, retry only crashed workers). Pin this for WR #10 |
| [OpenHands](https://github.com/OpenHands/OpenHands) | v1.53.0 (10 Dec, evening), MIT | Routine release; still the closest free Devin-style agent |

No new release: PR-Agent (still v0.51.0, pin for WR #9), Gitleaks (v8.30.1), Semgrep (v1.189.0), Argo CD (v3.6.6), chrome-devtools-mcp (v1.16.0). browser-pilot still has no release.

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [anomalyco/tear](https://github.com/anomalyco/tear) | Deterministic simulation, model-based and property-based testing for TypeScript, Rust and Swift; drives the real app, shrinks failures and gives a replay token | 1,367 | MIT | Created 10 Dec, v0.3.1. Finds race and state bugs that browser tests miss; complements Playwright, does not replace mabl. Watch, try once it passes v1 |
| [stefanpenner/git-mq](https://github.com/stefanpenner/git-mq) | Local pull requests, stacked worktrees and a merge queue kept in Git refs, for coding agents | 85 | MIT | Created 8 Dec, no release. A free merge-queue idea; watch only |

Hacker News, dev-tool items: "GitLab pushes a prompt injection to every instance" (727 points) is a reminder that AI review bots read untrusted text in pull requests and issues; keep review bots read-only and never let them run commands from PR text. HashiCorp still had no update on its HCP breach after 44 hours; rotate HCP tokens if any bot uses them.

No new WR issue: nothing new is mature enough to build on; WRs #9 and #10 still cover the build-our-own work.

## 2026-12-11 — Playwright QA pack pinned to v1.66.0 (issue #10)

The [Playwright QA pack](../cli/playwright-qa/) is now pinned to `@playwright/test` 1.66.0 (Apache-2.0), the release named in the 11 December scan. `@axe-core/playwright` stays at 4.14.1. The same three checks (browser smoke, HTTP API, axe WCAG 2.0 and 2.1 A/AA) still run locally and in the CircleCI `playwright-qa` job, against the loopback sample or a site set with `QA_BASE_URL`.

Compared with mabl: this pack still needs no mabl account and spends no mabl cloud credits. mabl still offers visual test authoring and managed self-healing; this pack uses tests kept in Git. The 10 December pricing note (unlimited local and CI runs on credit-based plans) is unchanged. Whether that is enough to stop using mabl stays with Audrey. This note does not cancel a plan.

## 2026-12-11 — Comment-only PR-Agent job for issue #9

`ci/pr-agent/` runs PR-Agent 0.51.0 (MIT) in CircleCI, not as a GitHub-hosted Action. The review lane is OpenRouter `anthropic/claude-opus-4.8` with fallback `deepseek/deepseek-r1` (the review profile: a different model from the coding lane, and not a Sonnet model). Auto-approval and auto-merge stay off. A pull request cannot turn them on through a settings file. Keys stay in CircleCI environment variables.

Is it good enough to cut one overlapping paid reviewer? Not on this evidence. It is a comment-only backup while Gitar's automatic reviews are paused. Bito, cubic, and Gitar still cover the same pull requests with their own apps, and a person still has to approve before merge. Audrey decides whether to drop one after she reads a live review from this job. This note does not cancel a plan.

## 2026-12-14 — Daily scan (Git-Master)

Official pages rechecked on 14 December 2026 (price-token compare and a read of the changed page text). GitHub releases, GitHub search and the Hacker News front page were checked the same day. This covers the gap since 11 December; no scan ran over the weekend.

### Tools we track

| Tool | What changed since 11 Dec | Verdict |
| --- | --- | --- |
| Gitar | The "Free for Open Source" plan now says it is not available to commercial projects (public repo and OSI license still required). Paid plan prices are unchanged | Wording only; our paid use is unaffected |
| mabl, Octopus Deploy, Devin, Bito, SonarCloud, CircleCI, cubic, GitGuardian, Neon | No price, free-tier or page change | Unchanged |

Subscription status (no amounts here; details are on the private Page): a monthly usage recap from the serverless Postgres host shows almost all of this month's cost comes from extra database branches, not compute, so pruning unused branches would cut it (any deletion needs Audrey's yes). An AI agent subscription and an AI search credit reload both failed to charge. A cloud-platform billing account is still past due. A consumer AI chat subscription ended on 12 December. An older secrets-manager invoice is still being chased. No new paid dev-tool vendor found.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [OpenHands](https://github.com/OpenHands/OpenHands) | v1.54.0 (12 Dec), MIT | Routine release; still the closest free Devin-style agent |

No new release: Playwright (v1.66.0, pinned for WR #10), PR-Agent (v0.51.0, pinned for WR #9), Gitleaks (v8.30.1), Semgrep (v1.189.0), Argo CD (v3.6.6), chrome-devtools-mcp (v1.16.0), tear (v0.3.1).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [poshan0126/cnp-review](https://github.com/poshan0126/cnp-review) | Code review, bug-hunting and security-audit skills for coding agents | 32 | MIT | Created 11 Dec, no release. Self-reported benchmark only; watch as a possible prompt pack for the PR-Agent job (WR #9) |
| [rriyansh/junit-triage](https://github.com/rriyansh/junit-triage) | Finds missing tests and real regressions across sharded JUnit XML reports; dependency-free Python CLI | 3 | MIT | Created 12 Dec. Could read Playwright JUnit output in CircleCI; too new to adopt |
| [joelp22-maker/kev-deadline-check](https://github.com/joelp22-maker/kev-deadline-check) | GitHub Action that fails a build when a dependency CVE is past its CISA KEV deadline | 0 | MIT | Created 14 Dec. Small idea we could copy into a scanner step; watch |

Hacker News, dev-tool items: "Google Antigravity CLI: 287 GB written in ~3.5h for a 25 MB background task log" (280 points), a reason to cap log size for any local agent runner; "HashiCorp HCP Terraform is still down after the weekend" (198 points), so don't depend on HCP for our deploys; "Show HN: TabRetake" re-records app demos from JSON with Playwright and FFmpeg.

No new WR issue: nothing new is mature enough to build on; WRs #9 and #10 still cover the build-our-own work.

## 2026-12-15 — Daily scan (Git-Master)

Official pages rechecked on 15 December 2026 (price-token compare plus a read of the changed page text, against the 14 December snapshots). GitHub releases, GitHub search and the Hacker News front page were checked the same day.

### Tools we track

| Tool | What changed since 14 Dec | Verdict |
| --- | --- | --- |
| Neon | Pricing page rewritten around whole-backend cost examples (Postgres, Auth, Object Storage, Functions, egress) instead of database-only "typical spend". Unit rates are unchanged: compute per CU-hour on Launch and Scale, storage per GB-month, 500 GB egress included per project, branch-hour rate, 100 free projects. The example totals are higher only because they now include the other services | Wording and examples only; no price or free-tier change |
| Gitar | Pricing page unchanged. Bot notes on our pull requests now say the author is close to the monthly PR review limit, which resets on 1 January, and point to sales for a higher limit | Same usage-cap story as before; still do not pay a higher tier. Our PR-Agent job (WR #9) is the backup |
| mabl, Octopus Deploy, Devin, Bito, SonarCloud, CircleCI, cubic, GitGuardian | No price, free-tier or page change | Unchanged |

Subscription status (no amounts here; details are on the private Page): no new paid dev-tool vendor found. An AI agent subscription and a photo-editor subscription failed to charge again. The cloud-platform billing account is still past due, and one of its projects is now at risk of suspension. The older secrets-manager invoice is still being chased.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [Kodus](https://github.com/kodustech/kodus-ai) | 2.2.21 and selfhosted-2.2.15 (15 Dec) | Routine releases; still a self-hosted reviewer backup |
| [Qlty](https://github.com/qltysh/qlty) | v0.681.0 (14 Dec), Business Source License | Routine |
| [Flux](https://github.com/fluxcd/flux2) | v2.10.2 (10 Dec), Apache-2.0 | Patch release |
| [Cypress](https://github.com/cypress-io/cypress) | v16.5.1 (8 Dec), MIT | Patch release |

No new release: Playwright (v1.66.0, pinned for WR #10), PR-Agent (v0.51.0, pinned for WR #9), OpenHands (v1.54.0), Gitleaks (v8.30.1), Semgrep (v1.189.0), Argo CD (v3.6.6), Woodpecker CI (v3.21.0), Kamal (v2.12.0), chrome-devtools-mcp (v1.16.0).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [runtypelabs/rsim](https://github.com/runtypelabs/rsim) | CLI for testing changes to AI agents | 8 | MIT | Created 14 Dec, no release. Could become a regression check for our bots' prompts; watch |
| [gerodp/bahia](https://github.com/gerodp/bahia) | Agent-agnostic development environment in Rust: parallel worktree sessions, cross-model reviews, PR watcher | 5 | MIT | Created 14 Dec. Too new; watch |
| [A7s-AI/a7s-builder](https://github.com/A7s-AI/a7s-builder) | Agent-native full-stack builder for Cloudflare Workers, D1 and R2 | 133 | MIT | Created 14 Dec. Not a replacement for a tool we pay for |

Caution: GitHub search also surfaced several 20-star Windows "utility" repos created within minutes of each other by throwaway-looking accounts (Git status dashboard, SSH key switcher, WSL disk compactor). That pattern is common for malware lures; do not download or run them.

Hacker News, dev-tool items: "HashiCorp HCP Terraform is still down after the weekend" (692 points), still a reason not to depend on HCP; "I got hacked and now treat local security with more care" (389 points), relevant to local agent runners; "Technical Review at Oxide" (464 points) on review culture; "Simulating iOS and Android" (peachsim, 244 points), a possible mobile test target later; "Show HN: Grad", an open-source post-training stack.

No new WR issue: nothing new is mature enough to build on; WRs #9 and #10 still cover the build-our-own work.

## 2026-12-16 — Daily scan (Git-Master)

Official pages rechecked on 16 December 2026 (price-token compare plus a read of the changed page text, against the 15 December snapshots). GitHub releases, GitHub search, the GitHub Changelog and the Hacker News front page were checked the same day.

### Tools we track

| Tool | What changed since 15 Dec | Verdict |
| --- | --- | --- |
| mabl, Octopus Deploy, Devin, Bito, SonarCloud, CircleCI, cubic, GitGuardian, Neon | No price or free-tier change. Only menu wording moved (Devin, GitGuardian, Neon navigation links) | Unchanged |
| Gitar | Pricing page unchanged. Bot is posting reviews on our pull requests again today | Still do not pay a higher tier; PR-Agent job (WR #9) stays the backup |

Subscription status (no amounts here; details are on the private Page): no new paid dev-tool vendor or receipt found. An AI search credit reload failed to charge again. Two phone-app subscriptions (not dev tools) were declined. A domain registrar sent a notice that domains will auto-renew.

### Platform news

GitHub [pull request artifacts](https://github.blog/changelog/2026-12-15-pull-request-artifacts-public-preview/) went to public preview on 15 December, free on github.com. Pull requests get an Artifacts tab for Markdown or HTML reports tied to a commit, published with `PUT /repos/{owner}/{repo}/pulls/{pr}/artifacts/{name}` or the `gh pr-artifact` extension, with no GitHub-hosted Actions needed. Our PR-Agent job (WR #9) and Playwright pack (WR #10) could post their review and test reports there from CircleCI. That fits inside those two WRs, so no new WR. Each account has to turn it on under Feature Preview.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [Argo CD](https://github.com/argoproj/argo-cd) | v3.6.7 (15 Dec), v3.7.0-rc1 pre-release (16 Dec), Apache-2.0 | Patch plus release candidate; stay on stable |
| [Cypress](https://github.com/cypress-io/cypress) | v16.6.0 (15 Dec), MIT | Minor release |
| [Kodus](https://github.com/kodustech/kodus-ai) | 2.2.22 (16 Dec) | Routine |

No new release: Playwright (v1.66.0, pinned for WR #10), PR-Agent (v0.51.0, pinned for WR #9), OpenHands (v1.54.0), Gitleaks (v8.30.1), Semgrep (v1.189.0), TruffleHog (v3.100.1), Trivy (v0.77.0), Qlty (v0.681.0), Flux (v2.10.2), Woodpecker CI (v3.21.0), Kamal (v2.12.0), chrome-devtools-mcp (v1.16.0), SonarQube Community (26.12).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [github/pr-artifacts-getting-started](https://github.com/github/pr-artifacts-getting-started) | GitHub's sample recipes for PR artifacts (assessment and visual diff scripts) | 27 | MIT | Official. Use the recipes when WR #9 and #10 are built |
| [saadkamal/opensky](https://github.com/saadkamal/opensky) | Voice or text desktop-control agent, open-source answer to OpenAI's new Skydive | ~1.9k | MIT | Created 14 Dec, on the HN front page. Not a replacement for a tool we pay for |
| [icodehq/icode-dive](https://github.com/icodehq/icode-dive) | Another Skydive-style voice computer-use harness | 493 | Apache-2.0 | Created 15 Dec by a two-month-old account with 3 followers. Treat with caution; don't run it |

Hacker News, dev-tool items: "Go Contributions in the LLM Era" (Go blog, 496 points) on how a big project handles AI-written patches; "AI was cheap until we couldn't work without it" (349 points), on AI tool price rises, which backs our build-our-own plan; "AI attack tools are making margin calls on tech debt" (Krebs, 389 points), a reason to keep secret and dependency scanning on; Fly.io "Sprites 2" (162 points), sandbox VMs for agents.

No new WR issue: WRs #9 and #10 still cover the build-our-own work, and PR artifacts fit inside them.

## 2026-12-17 — Daily scan (Git-Master)

Official pages rechecked on 17 December 2026 (price-token compare plus a read of the changed page text, against the 16 December snapshots). Vendor changelogs (CircleCI, Devin, Neon, Octopus), GitHub releases, GitHub search, the GitHub Changelog and the Hacker News front page were checked the same day.

### Tools we track

| Tool | What changed since 16 Dec | Verdict |
| --- | --- | --- |
| mabl, Octopus Deploy, Devin, Bito, Gitar, SonarCloud, CircleCI, cubic, GitGuardian | No price or free-tier change. Page text identical apart from markup | Unchanged |
| Neon | No price or free-tier change. The menu gained a new "Software factories" solutions page (marketing for coding agents that turn issues into PRs on Neon branches) | Unchanged; nothing to buy |
| CircleCI changelog | 15 Dec: Xcode 27.3 image and a Server 4.9.10 patch. No plan or credit change | Unchanged |
| Devin release notes | 15 Dec: UI language and attachment features only | Unchanged |

Subscription status (no amounts here; details are on the private Page): no new paid dev-tool vendor or receipt found. An AI agent subscription and a photo-editing API subscription that were already failing failed to charge again, and the agent vendor says the plan could not be renewed. GitHub emailed two permission-update requests from already-installed GitHub Apps (an AI agent connector and a cloud host); leave them for Audrey to accept or ignore.

### Platform news

- GitHub CLI now issues [expiring tokens by default for new sign-ins](https://github.blog/changelog/2026-12-16-github-cli-expiring-tokens-by-default-for-new-logins-ga/) (16 Dec). Existing `gh` logins keep working, but any bot box or runner that signs in again will get a token that expires, so scheduled scripts that rely on `gh` may need a re-login or a refresh step. Worth a note in the auto-heal scripts.
- GitHub code scanning: [weekly scheduled AI scans](https://github.blog/changelog/2026-12-16-code-scanning-automatic-triggers-for-full-repo-ai-scans-public-preview/) (public preview) and [assigning alerts to agentic autofix through the REST API](https://github.blog/changelog/2026-12-16-assign-code-scanning-alerts-to-agentic-autofix-with-github-rest-api/). Free on public repos; on private repos code scanning is a paid add-on, so we do not turn it on there.
- Security news to act on: Redis [confirmed a breach](https://redis.io/blog/security-incident-redis-development-systems-122026/) of backups from 26 customer databases (check whether any app uses a Redis Cloud database and rotate its password if so); PgBouncer 1.26.2 fixes 10 CVEs (Neon manages its own pooler; self-hosted poolers should update); a Linux privilege-escalation bug affects kernels from v4.20 (patch boxes and runners when distros ship fixes); a critical PHP security release is coming.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [OpenCode](https://github.com/anomalyco/opencode) | v2.6.0 and v2.6.1 (17 Dec), MIT, about 234k stars | Desktop app moved from Electron to native Rust (on the HN front page). Free AI coding agent that works with our existing model keys; no change to what we pay for |
| [TruffleHog](https://github.com/trufflesecurity/trufflehog) | v3.100.2 (17 Dec), AGPL-3.0 | Patch release |
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | v1.17.0 (17 Dec), Apache-2.0 | Minor release; complements Playwright |
| [Kodus](https://github.com/kodustech/kodus-ai) | 2.2.23 (16 Dec) | Routine |

No new release: Playwright (v1.66.0, pinned for WR #10), PR-Agent (v0.51.0, pinned for WR #9), OpenHands (v1.54.0), Gitleaks (v8.30.1), Semgrep (v1.189.0), Trivy (v0.77.0), Qlty (v0.681.0), Flux (v2.10.2), Woodpecker CI (v3.21.0), Kamal (v2.12.0), SonarQube Community (26.12), Argo CD (v3.6.7 stable, v3.7.0-rc1), Cypress (v16.6.0).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [current/matter](https://github.com/current/matter) | Control Claude Code, Codex and other coding agents from any computer or phone | ~320 | MIT | Created 15 Dec. Convenience tool; replaces nothing we pay for. Watch |
| [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | Open-source voice and screen agent for macOS (Skydive alternative) | ~24k | MIT | Created 15 Dec. Very fast star growth for a two-day-old repo; not a dev tool we pay for. Watch only |
| [lymvista/DeskDive](https://github.com/lymvista/DeskDive) | Rust Skydive-style desktop agent for Linux, Windows and macOS | ~2.0k | Apache-2.0 | Created 15 Dec. Not a replacement for a paid tool |

Caution, do not download or run: GitHub search for "testing", "ci" and "deploy" is flooded by about 190-star repos created on 14 December by throwaway-looking accounts that claim to ship paid Windows software for free (test automation IDEs, SQL deploy tools, MATLAB, Cinema 4D and sample libraries), plus a "Lossless Scaling" desktop repo from a zero-follower account and a cluster of NSFW "AI generator" repos with no license. That pattern is typical of malware lures.

Hacker News, dev-tool items: OpenCode's native Rust rewrite (153 points); "AI undermines decades of research on effective problem solving" (fast.ai, 580 points); Redis breach (406 points); PgBouncer CVEs (270 points).

No new WR issue: nothing found today replaces a paid tool or adds build work beyond WRs #9 and #10.

## 2026-12-18 — Daily scan (Git-Master)

Official pages rechecked on 18 December 2026 (price-token compare plus a read of changed page text against the 17 December snapshots). Vendor changelogs (CircleCI, Devin, Neon), GitHub releases, GitHub search, the GitHub Changelog and the Hacker News front page were checked the same day.

### Tools we track

| Tool | What changed since 17 Dec | Verdict |
| --- | --- | --- |
| mabl, Octopus Deploy, Bito, Gitar, SonarCloud, CircleCI, cubic, GitGuardian, Neon | No price or free-tier change. Gitar's bot noted the monthly PR review limit is nearly reached until 1 January (fits the decision not to buy a higher tier) | Unchanged |
| Devin | No price or free-tier change. Release notes (17 Dec): Enterprise multiple organization roles for users and IdP groups only | Unchanged |

Subscription status (no amounts or account details here; details are on the private Page): no new paid dev-tool vendor or receipt found. Previously failing AI, cloud billing and photo-editing subscriptions sent repeat payment notices. Perplexity announced Perplexity for Engineering (Mac app and CLI coding agent); noted for awareness, nothing to buy.

### Platform and security news

- GitHub code scanning: [AI Scan adds alerts for weak and classical cryptography](https://blog.github.com/changelog/2026-12-18-ai-scan-support-for-cryptographic-strength-and-pqc-migration-alerts-public-previ/) (18 Dec, public preview). Free on public repos; paid add-on on private repos, so keep off private repos.
- GitHub MCP server: [list GitHub Code Quality findings via MCP](https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/) (17 Dec); pull request Overview page adds check reruns and review management (public preview, 17 Dec).
- Security news to note: Keycloak authentication-bypass / account-takeover vulnerability (CVE-2026-127227); 1Password browser autofill leak disclosure; Contabo VPS breach report.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [Playwright](https://github.com/microsoft/playwright) | v1.66.1 (18 Dec), Apache-2.0, ~102.8k stars | Patch release (WebKit macOS locale fix and Firefox rolls). WR #10 currently pins v1.66.0; safe to bump later |
| [OpenHands](https://github.com/OpenHands/OpenHands) | v1.55.0 (18 Dec), MIT, ~95.8k stars | Adds DigitalOcean session support |
| [OpenCode](https://github.com/anomalyco/opencode) | v2.6.4 (18 Dec), MIT, ~234.1k stars | Consolidates sessions sidebar and top tabs |
| [Semgrep](https://github.com/semgrep/semgrep) | v1.190.0 (17 Dec), LGPL-2.1, ~18.4k stars | Adds CLI upgrade notice in `semgrep ci` |
| [Qlty](https://github.com/qltysh/qlty) | v0.682.0 (18 Dec), ~3.3k stars | Adds `--no-cloud-config` / `QLTY_NO_CLOUD_CONFIG` flag to force local `.qlty/qlty.toml` |
| [Kamal](https://github.com/basecamp/kamal) | v2.13.0 (18 Dec), MIT, ~14.8k stars | Security update requiring `kamal-proxy` v0.10.5 (fixes GHSA-g5gj-723m-2f9x) |
| [Kodus](https://github.com/kodustech/kodus-ai) | web-1.2.20 (17 Dec), ~1.7k stars | Routine |

No new release: PR-Agent (v0.51.0, pinned for WR #9), TruffleHog (v3.100.2), Gitleaks (v8.30.1), Trivy (v0.77.0), Flux (v2.10.2), Woodpecker CI (v3.21.0), SonarQube Community (26.12), Argo CD (v3.6.7), Cypress (v16.6.0), chrome-devtools-mcp (v1.17.0).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [ftooling/fcode](https://github.com/ftooling/fcode) | Native Rust coding-agent harness (CLI, TUI, Tauri desktop, MCP, ACP, `/swarm`) | ~176 | AGPL-3.0 | Created 17 Dec. Watch; replaces nothing we pay for |
| [huizhi-ai/AI-IAM](https://github.com/huizhi-ai/AI-IAM) | Identity, RBAC and MCP gateway governance for humans and AI agents | ~578 | MIT | Created 16 Dec. Watch; not a replacement for a paid tool |
| [perplexityai/perplexity](https://github.com/perplexityai/perplexity) | CLI for Perplexity for Engineering (steers Perplexity Computer sessions from terminal or CI) | ~40 | Custom / NOASSERTION | Announced 17/18 Dec. Vendor CLI; nothing to buy |
| [anthropics/rattle](https://github.com/anthropics/rattle) | Research preview Rust-like dependently-typed verification language | ~422 | Apache-2.0 | Created 17 Dec. Unmaintained research preview; not for production |
| [web-casa/divemakeup](https://github.com/web-casa/divemakeup) | ~30 MB Go open-source alternative to OpenAI Skydive (v0.4.2) | ~593 | Custom / NOASSERTION | Created 17 Dec (HN 210 pts). Not a dev tool we pay for |

Hacker News, dev-tool and security items: Mistral 5 Nano and Flash (1,550 pts); OpenCode v2.6.0 native desktop on Rune (994 pts); 1Password autofill leak (542 pts); Keycloak CVE-2026-127227 (439 pts); Lies, Damned Lies, and AI Benchmarks (298 pts); Contabo breach (151 pts).

No new WR issue: nothing found today replaces a paid tool or adds build work beyond WRs #9 and #10.

## 2026-12-22 — Daily scan (Git-Master)

Official pages rechecked on 22 December 2026 (price-token compare plus a read of changed page text against the 18 December snapshots). Vendor changelogs (Devin, GitHub), GitHub releases, GitHub search, the GitHub Changelog and the Hacker News front page were checked the same day. This covers the gap since 18 December; no scan ran on 19–21 December.

### Tools we track

| Tool | What changed since 18 Dec | Verdict |
| --- | --- | --- |
| mabl, Octopus Deploy, Devin, Bito, Gitar, SonarCloud, CircleCI, cubic, GitGuardian, Neon | No price or free-tier change | Unchanged |

### Platform news

- Devin release notes (21 Dec): Devin Review compatibility for GitLab and Azure DevOps improved (fresh review on re-request); a beta v3 API for Code Scan finding activity timelines (up to 1,000 events); and a `branch` target parameter for single-repo Code Scans via API. No price or free-tier change.
- GitHub Changelog (21 Dec): Claude Opus 5.6 and Claude Sonnet 5.6 launched in Copilot; issue timeline preview enabled by default. GitHub Agentic Workflows posted its 21 Dec weekly update.
- Kimi K3.2 Flash launched.

### FOSS alternatives in the table: new releases

| Project | Release | Note |
| --- | --- | --- |
| [OpenHands](https://github.com/OpenHands/OpenHands) | v1.58.0 (21 Dec), MIT, ~96.1k stars | Routine release; still the closest free Devin-style agent |
| [OpenCode](https://github.com/anomalyco/opencode) | v2.6.7 (22 Dec), MIT, ~235.3k stars | Patch release |
| [Kamal](https://github.com/basecamp/kamal) | v2.13.0 (18 Dec), MIT, ~14.8k stars | Already noted on 18 Dec; still current |

Unchanged / verified current: Playwright (v1.66.1, Apache-2.0, ~103.1k stars, pinned path for WR #10), Argo CD (v3.6.7, Apache-2.0, ~24.9k stars), Kodus (2.2.28, AGPLv3, ~1.8k stars), Semgrep (v1.190.0, LGPL-2.1, ~18.4k stars), Qlty (v0.682.1, BSL-1.1, ~3.3k stars), PR-Agent (v0.51.0, MIT, ~17.2k stars, pinned for WR #9), Gitleaks (v8.30.1, MIT, ~32.0k stars), TruffleHog (v3.100.2, AGPL-3.0, ~30.3k stars), Trivy (v0.77.0, Apache-2.0, ~41.3k stars), Cypress (v16.6.0, MIT, ~51.1k stars), Flux (v2.10.2, Apache-2.0, ~8.9k stars), Woodpecker CI (v3.21.0, Apache-2.0, ~8.4k stars).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [day50-dev/unrefuse](https://github.com/day50-dev/unrefuse) | Pi, Claude Code and OpenCode plugin that auto-switches models when hitting refusals | ~54 | — | Show HN, 121 pts. Watch |
| [web-casa/divemakeup](https://github.com/web-casa/divemakeup) | ~30 MB Go cross-platform (macOS/Windows/Linux) open-source alternative to OpenAI Skydive | ~1.3k | Apache-2.0 | Created 17 Dec; already on the 18 Dec watch list, now with a public license. Watch |
| [huizhi-ai/AI-IAM](https://github.com/huizhi-ai/AI-IAM) | Enterprise identity, RBAC and gateway governance for humans and AI agents (OIDC/JWT, token exchange) | ~922 | MIT | Created 16 Dec; already on the 18 Dec watch list. Watch |
| [anthropics/rattle](https://github.com/anthropics/rattle) | Research preview Rust-like dependently-typed verification language | ~31.2k | Apache-2.0 | Grew from ~422 stars on 18 Dec. Still a research preview; not for production |

Hacker News, dev-tool items: discussion focused on Claude 5.6 coding/security refusals (1,330 pts) and alternatives, plus Inboxctl (80 pts).

No new WR issue: nothing found today replaces a paid tool or adds build work beyond WRs #9 and #10.

## Daily scan — 2026-12-24

Scanned by Git-Master. Public facts only (no personal amounts or account details).

### Tracked tools: pricing and free-tier check

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No public pricing or free-tier changes since the 22 Dec 2026 scan.
- **Devin changelog (22 Dec):** Redesigned sidebar session rows and Bot avatars on Home; inline 3D model attachment previews in chat. Also published a benchmark write-up (*Neon vs. Opus: we measured what benchmarks can't tell you*).
- **GitHub Changelog (22–23 Dec):** Secret scanning added CrowdStrike and GoDaddy detectors (23 Dec) and a Confluent detector (22 Dec); public secret monitoring added alerts for generic patterns (22 Dec).

### FOSS alternatives: release check

- **New releases since 22 Dec:**
  - **Cypress** `v16.7.0` (23 Dec 2026, MIT, ~51.1k stars) — up from `v16.6.0`.
  - **OpenHands** `v1.60.0` (24 Dec 2026, MIT, ~96.3k stars) — up from `v1.58.0`.
  - **TruffleHog** `v3.101.0` (22 Dec 2026, AGPL-3.0, ~30.3k stars) — up from `v3.100.2`.
  - **Kodus** `selfhosted-2.2.16` (23 Dec 2026, AGPLv3, ~1.8k stars) — latest self-hosted tag.
- **Unchanged since 22 Dec:** Playwright (`v1.66.1`, Apache-2.0, ~103.3k stars, pinned path for WR #10), OpenCode (`v2.6.7`, MIT, ~235.9k stars), PR-Agent (`v0.51.0`, MIT, ~17.3k stars, pinned for WR #9), Kamal (`v2.13.0`, MIT, ~14.8k stars), Argo CD (`v3.6.7`, Apache-2.0, ~24.9k stars), Flux (`v2.10.2`, Apache-2.0, ~8.9k stars), Semgrep (`v1.190.0`, LGPL-2.1, ~18.5k stars), Qlty (`v0.682.1`, BSL-1.1, ~3.3k stars), Gitleaks (`v8.30.1`, MIT, ~32.1k stars), Trivy (`v0.77.0`, Apache-2.0, ~41.4k stars), Woodpecker CI (`v3.21.0`, Apache-2.0, ~8.5k stars).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [erfanzar/inferrex](https://github.com/erfanzar/inferrex) | Independent Rust + Metal 4.1 LLM inference engine for Apple Silicon (runs 95B MoE in 23 GiB) | ~619 | MIT | `v0.1.0` (23 Dec), Show HN (327 pts). Watch |
| [taisuii/cve-2026-114015-capture](https://github.com/taisuii/cve-2026-114015-capture) | Go GUI tool for reproducing CVE-2026-114015 HTTPS MITM capture | ~294 | MIT | Created 23 Dec. Security testing watch |
| [ComposioHQ/botstack](https://github.com/ComposioHQ/botstack) | Deploy always-on AI bots to Vercel with one command | ~226 | MIT | Created 22 Dec. Watch |
| [manurueda/dardo](https://github.com/manurueda/dardo) | Open-source Rust voice and screen agent (Skydive alternative) | ~152 | MIT | `v0.4.76` (24 Dec), Show HN (92 pts). Watch |

Hacker News dev-tool highlights: Devin's *Neon vs. Opus* write-up (453 pts), Rust `1.101.0` release (85 pts), and Samsung moving SmartThings API access behind a paywall (200 pts).

No new WR issue: nothing found today replaces a paid tool or adds build work beyond WRs #9 and #10.

## Daily scan — 2026-12-25

Scanned by Git-Master. Public facts only (no personal amounts or account details).

### Tracked tools: pricing and free-tier check

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No public pricing or free-tier changes since the 24 Dec 2026 scan (all nine official pricing pages verified HTTP 200).
- **Devin changelog:** No new entry since 22 Dec 2026.
- **GitHub Changelog (24 Dec):** Added automations cron trigger and additional updates in GitHub Copilot for JetBrains.

### FOSS alternatives: release check

- **New releases since 24 Dec:** None (holiday quiet day across the tracked list).
- **Unchanged since 24 Dec:** Playwright (`v1.66.1`, Apache-2.0, pinned path for WR #10), Cypress (`v16.7.0`, MIT), OpenHands (`v1.60.0`, MIT), OpenCode (`v2.6.7`, MIT), PR-Agent (`v0.51.0`, MIT, pinned for WR #9), Kamal (`v2.13.0`, MIT), Argo CD (`v3.6.7`, Apache-2.0), Flux (`v2.10.2`, Apache-2.0), Semgrep (`v1.190.0`, LGPL-2.1), Qlty (`v0.682.1`, BSL-1.1), TruffleHog (`v3.101.0`, AGPL-3.0), Gitleaks (`v8.30.1`, MIT), Trivy (`v0.77.0`, Apache-2.0), Woodpecker CI (`v3.21.0`, Apache-2.0), Kodus (`selfhosted-2.2.16`, AGPLv3).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [divergentlabsxyz/alderson](https://github.com/divergentlabsxyz/alderson) | Self-hosted Rust + ONNX streaming security sidecar for Envoy, CloudTrail, host, and AI-agent telemetry | ~214 | Custom (NOASSERTION) | Created 23 Dec. Security telemetry watch |
| [Barrierpacut/vibe-audit](https://github.com/Barrierpacut/vibe-audit) | Local-first AI code security scanner for missing auth middleware, IDOR, hardcoded secrets, and logic bugs | ~101 | MIT | Created 24 Dec. Security scanning watch |
| [AgentlyLabs/OpenFactory](https://github.com/AgentlyLabs/OpenFactory) | Open standard for building and testing software with AI agents | ~98 | MIT | Created 24 Dec. Agent testing watch |
| [liuhao321/AIQE](https://github.com/liuhao321/AIQE) | AI-assisted testing platform for requirements, test cases, web, app, and API automation | ~56 | MIT | Created 23 Dec. QA/testing watch |
| [0xBreadguy/ai-slop-lint](https://github.com/0xBreadguy/ai-slop-lint) | Fast zero-dependency Rust prose linter for AI agent self-checks | ~49 | Apache-2.0 | Created 23 Dec. Linter watch |

Hacker News dev-tool & security highlights: upstream `anacron` backdoor since Dec 2025 disclosed on `oss-security` (657 pts), `Neutrino-2` 26B reasoning model in 4.8 GB (739 pts), *A sonnet for another machine* on EIM-1 agent behavior (457 pts), and *Beating optimized CUDA with ordinary Rust* (423 pts).

No new WR issue: nothing found today replaces a paid tool or adds build work beyond WRs #9 and #10.

## Daily scan — 2026-12-28

Scanned by Git-Master. Public facts only (no personal amounts or account details). Covers the gap since the 25 Dec 2026 scan.

### Tracked tools: pricing and free-tier check

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No list-price or free-tier change since the 25 Dec 2026 scan (all official pricing pages returned HTTP 200; compared with the saved 18 Dec snapshots).
- **Wording and offer changes seen (no price change):**
  - **mabl:** pricing page rewritten ("mabl pricing: how plans and credits work"). Still one annual, credit-based plan with a quote, a 14-day free trial, and unlimited local and CI runs; mobile app testing, a Technical Account Manager, and extra cloud credits are listed as add-ons.
  - **Devin:** pricing page adds a limited-time "Free with ChatGPT" offer ($0, no card; Devin Cloud credit for 30 days for Free accounts that connect a paid ChatGPT plan; redeem by 3 Jan 2027). Free, Pro, Max, and Teams list prices are unchanged.
  - **GitGuardian:** two Business-plan feature lines (NHI governance; corporate data sources) are now marked "(add-on)".
  - **SonarQube Cloud:** the SCA note now says Advanced Security SCA is available on SonarQube Cloud Team and Enterprise (previously "Enterprise plan users").
  - **Octopus Deploy:** renewal-price wording rephrased; same third-highest-of-12-months method.
  - **Bito:** marketing line wording only. **CircleCI, cubic:** no text change.
- **Devin release notes (23 Dec):** Claude Opus 5.6 (Preview) agent mode, large-file direct upload, Streamer mode, in-place Devin Review finding updates on GitLab/Bitbucket/Azure DevOps, branch picker for multi-repo code scans. Features only, no plan change.
- **CircleCI changelog:** latest entry 18 Dec (stacked PR pipeline values, step outputs). No plan change.
- **GitHub Changelog (26 Dec):** secret scanning added Anthropic and Baseten detectors.

### FOSS alternatives: release check

- **New releases since 25 Dec:** Kodus `selfhosted-2.2.17` (26 Dec 2026; also `2.2.30`), 1,769 stars, AGPLv3 upstream (GitHub license field shows NOASSERTION).
- **Unchanged since 25 Dec:** Playwright (`v1.66.1`, Apache-2.0, 103,703 stars, pinned path for WR #10), Cypress (`v16.7.0`, MIT, 51,128 stars), OpenHands (`v1.60.0`, MIT, 96,589 stars), OpenCode (`v2.6.7`, MIT, 237,155 stars), PR-Agent (`v0.51.0`, MIT, 17,334 stars, pinned for WR #9), Kamal (`v2.13.0`, MIT, 14,834 stars), Argo CD (`v3.6.7`, Apache-2.0, 24,945 stars), Flux (`v2.10.2`, Apache-2.0, 8,884 stars), Semgrep (`v1.190.0`, LGPL-2.1, 18,567 stars), Qlty (`v0.682.1`, 3,257 stars), TruffleHog (`v3.101.0`, AGPL-3.0, 30,397 stars), Gitleaks (`v8.30.1`, MIT, 32,212 stars), Trivy (`v0.77.0`, Apache-2.0, 41,456 stars), Woodpecker CI (`v3.21.0`, Apache-2.0, 8,468 stars).

### New and trending

| Project | What it is | Stars | License | Note |
| --- | --- | --- | --- | --- |
| [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser) | 26 MB headless browser written in Blood, with Playwright, Puppeteer, Selenium and MCP interfaces | 4,005 | MIT | `v0.1.12` (28 Dec), Product Hunt 26 Dec. Early; watch for testing use |
| [AgentlyLabs/OpenFactory](https://github.com/AgentlyLabs/OpenFactory) | Open standard for AI software factories across Claude Code, Codex and others | 853 | MIT | Up from ~98 stars on 25 Dec. Watch |
| [DoneitP1/DepBisect](https://github.com/DoneitP1/DepBisect) | Finds which combination of Python dependency updates broke the tests | 257 | MIT | `v0.5.0` (27 Dec). Testing watch |
| [davynaut/mcp-compat](https://github.com/davynaut/mcp-compat) | CLI and GitHub Action that checks MCP bundles for startup failures, tool schemas and breaking changes | 185 | MIT | `v0.5.0` (27 Dec). Testing watch |
| [andreaskruszakin/Bonker](https://github.com/andreaskruszakin/Bonker) | Browser driver for AI agents and tests; runs existing Playwright tests in Chromium, WebKit and Firefox | 106 | Apache-2.0 | `v0.4.8` (27 Dec). Early; watch |
| [divergentlabsxyz/alderson](https://github.com/divergentlabsxyz/alderson) | Self-hosted security telemetry sidecar | 259 | Custom (NOASSERTION) | `v2.0.0` (28 Dec); was ~214 stars on 25 Dec. Watch |

GitHub weekly trending also shows NVIDIA/garak (LLM vulnerability scanner, Apache-2.0, 13,594 stars, latest `v0.18.0` on 4 Dec). Product Hunt (26–27 Dec): Blood Browser, T3 Code v0.1.18 (open-source app to run coding agents), Reverse API Engineer.

Hacker News highlights: "Anthropic engineer confirms putting a trojan in Claude Desktop" (2,152 pts, 27 Dec; unverified social post, worth watching if Claude Desktop is used), NixOS laptop backdoor report (633 pts), Proxmox VE container-console root flaw (221 pts), OpenSSH 10.7 (253 pts), Ansible Galaxy outage over 24 hours (204 pts), Bitbucket deleting old repositories without warning (184 pts).

No new WR issue: nothing found today replaces a paid tool or adds build work beyond WRs #9 and #10.

## Daily scan — 2026-12-29

Scanned by Git-Master. Public facts only. Compared with the 28 Dec 2026 scan. Dates below are America/Denver.

### Tracked tools: pricing, free tiers and API changes

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No pricing, free-tier or API change found. All nine official pricing pages returned HTTP 200, and their visible text is identical to the saved 28 Dec snapshots. [mabl](https://www.mabl.com/pricing), [Octopus](https://octopus.com/pricing/overview/), [Devin](https://devin.ai/pricing), [Bito](https://bito.ai/pricing/), [Gitar](https://www.sonarsource.com/plans-and-pricing/gitar/), [Sonar](https://www.sonarsource.com/plans-and-pricing/), [CircleCI](https://circleci.com/pricing/), [cubic](https://www.cubic.dev/pricing-plans), [GitGuardian](https://www.gitguardian.com/pricing).
- **Changelogs:** No new product release notes since 28 Dec found for [Devin](https://docs.devin.ai/release-notes/overview) (latest 23 Dec 2026), [CircleCI](https://circleci.com/changelog/) (unchanged), [Gitar](https://docs.gitar.ai/release-notes) (latest 21 Dec 2026), [GitGuardian](https://docs.gitguardian.com/releases/saas) (latest 24 Dec 2026), or [Bito](https://docs.bito.ai/changelog) (latest dated entry 18 Sep 2026). The [cubic changelog](https://docs.cubic.dev/changelog) showed no change to its visible text. Sonar and Octopus blogs and the GitHub Changelog feed are also unchanged since 28 Dec.
- **Blog posts:** mabl's blog now features a [guide to using mabl with Claude Code, Cursor and Claude through MCP](https://www.mabl.com/blog/mabl-mcp-claude-code-cursor), dated 24 Dec 2026. [GitGuardian's blog](https://blog.gitguardian.com/) added an article on AWS Credential Daemon and AI agent secrets (29 Dec 2026). No pricing change was recorded alongside either post.
- **Coverage limit:** mabl's help-center release notes returned HTTP 403, so mabl updates were checked through its blog.

### FOSS alternatives: release check

- **OpenCode:** [v2.7.0](https://github.com/anomalyco/opencode/releases/tag/v2.7.0) removes the standalone `webfetch` tool in favor of Code Mode `fetch()`, still gated by the `webfetch` permission. Custom agents that deny `execute` must allow it to fetch URLs directly.
- **Qlty:** [v0.683.0](https://github.com/qltysh/qlty/releases/tag/v0.683.0) expands usage telemetry, including a random install ID, coding agent and plugin results. The release notes say `QLTY_TELEMETRY=off` turns off all telemetry. Set this if Qlty is used in this toolkit, which does not allow telemetry.
- The other 13 tracked alternatives have the same latest release as on 28 Dec.

| Project | Stars | License (GitHub) | Latest release |
| --- | --- | --- | --- |
| [microsoft/playwright](https://github.com/microsoft/playwright) | 103,812 | Apache-2.0 | `v1.66.1` (17 Dec 2026) |
| [cypress-io/cypress](https://github.com/cypress-io/cypress) | 51,126 | MIT | `v16.7.0` (22 Dec 2026) |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 96,659 | MIT | `v1.60.0` (24 Dec 2026) |
| [anomalyco/opencode](https://github.com/anomalyco/opencode) | 237,499 | MIT | `v2.7.0` (29 Dec 2026) |
| [The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent) | 17,345 | MIT | `v0.51.0` (30 Nov 2026) |
| [basecamp/kamal](https://github.com/basecamp/kamal) | 14,833 | MIT | `v2.13.0` (18 Dec 2026) |
| [argoproj/argo-cd](https://github.com/argoproj/argo-cd) | 24,947 | Apache-2.0 | `v3.6.7` (15 Dec 2026) |
| [fluxcd/flux2](https://github.com/fluxcd/flux2) | 8,884 | Apache-2.0 | `v2.10.2` (10 Dec 2026) |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | 18,590 | LGPL-2.1 | `v1.190.0` (17 Dec 2026) |
| [qltysh/qlty](https://github.com/qltysh/qlty) | 3,258 | NOASSERTION | `v0.683.0` (28 Dec 2026) |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | 30,416 | AGPL-3.0 | `v3.101.0` (22 Dec 2026) |
| [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) | 32,238 | MIT | `v8.30.1` (20 Mar 2026) |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | 41,490 | Apache-2.0 | `v0.77.0` (1 Dec 2026) |
| [woodpecker-ci/woodpecker](https://github.com/woodpecker-ci/woodpecker) | 8,472 | Apache-2.0 | `v3.21.0` (25 Nov 2026) |
| [kodustech/kodus-ai](https://github.com/kodustech/kodus-ai) | 1,777 | NOASSERTION | `selfhosted-2.2.17` (26 Dec 2026) |

GitHub does not identify a specific license (NOASSERTION) for Kodus or Qlty. Kodus was previously recorded here as AGPLv3 upstream.

### New and trending

| Project | What it is | Stars | License | Latest release | Source and assessment |
| --- | --- | --- | --- | --- | --- |
| [Sequester-AG/twinjar](https://github.com/Sequester-AG/twinjar) | Tests a website as several signed-in users at once using a local AI agent | 56 | Apache-2.0 | `v0.2.0` (28 Dec 2026) | New GitHub repo. Testing; watch. Very early |
| [zhinea/tinydroid](https://github.com/zhinea/tinydroid) | Lightweight Android emulator; upstream describes 50 MB of RAM use and Android 11 support | 1,730 | PolyForm Noncommercial 1.0.0 | `v0.11.5` (29 Dec 2026) | New GitHub repo. Possible mobile testing; not a FOSS replacement, because business use needs a paid license |
| [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | Computer-use agent and CLI for desktop, browser and terminal workflows on isolated targets | 14,351 | Apache-2.0 | `v0.0.2` prerelease (22 Dec 2026) | Product Hunt launch 28 Dec 2026. Worth evaluating later for exploratory testing |
| [HHAKOBIAN/claudus](https://github.com/HHAKOBIAN/claudus) | Code editor and GUI for Claude Code; shows changes and runs several agents | 296 | MIT | `v0.1.10` (29 Dec 2026) | New GitHub repo. AI coding agents; watch |
| [go-gitea/gitea](https://github.com/go-gitea/gitea) | Self-hosted Git hosting, code review, packages and CI/CD | 59,916 | MIT | `v29.0.0` (28 Dec 2026) | Hacker News, 28 Dec 2026. Established, but no current need to move hosting |
| [lukasschwab/glint](https://github.com/lukasschwab/glint) | Go-defined metalinter, presented as an alternative to golangci-lint | 10 | MIT | `v1.0.5` (28 Dec 2026) | Show HN, 28 Dec 2026. Narrow Go-only use |
| [rohandhar6824-debug/pinmcp](https://github.com/rohandhar6824-debug/pinmcp) | Local SHA-256 lockfile, security scanner and stdio proxy for MCP, per its launch post | 1 | MIT | `v0.1.1` (28 Dec 2026) | Show HN, 28 Dec 2026. Security scanning; very early |
| [skill-hub-xyz/autopilot-oss](https://github.com/skill-hub-xyz/autopilot-oss) | Self-hosted agents that take tickets to deployment, with human approval | 4 | MIT | `v0.1.0` (16 Dec 2026) | Show HN, 28 Dec 2026. Coding agents and deployment; very early |

GitHub daily trending also showed NousResearch/hermes-agent (general AI agent). Product Hunt also listed Latte (queues Claude Code tasks), Step Code (StepFun coding agent), Stint Browser (headless Rust browser) and Cloudy (Cloudflare Workers in the Mac menu bar).

An official post appeared on Hacker News: Anthropic's [Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude), amid renewed discussion of Claude Desktop.

No new WR issue: testing remains covered by WR #10 and code review by WR #9. None of today's discoveries is established enough, or distinct enough, to start another toolkit build.

## Daily scan — 2026-12-30

Scanned by Git-Master. Public facts only. Compared with the 29 Dec 2026 scan. Dates below are America/Denver.

### Tracked tools: pricing, free tiers and API changes

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No pricing, free-tier or API change found. All nine official pricing pages returned HTTP 200, and their visible text is identical to the saved 29 Dec snapshots.
- **Changelogs:** No new release notes since 29 Dec at [Devin](https://docs.devin.ai/release-notes/overview), [CircleCI](https://circleci.com/changelog/) or the [cubic changelog](https://docs.cubic.dev/changelog) (visible text unchanged). Octopus blog and the GitHub Changelog feed are unchanged.
- **Blog posts (informational, no pricing change):** mabl published [a permissions framework for agentic systems](https://www.mabl.com/blog) (agent identity and per-agent caps). Sonar's blog reordered its GPT-6.3 Astra evaluation (not new). GitGuardian published a [GitHub Actions security best-practices cheat sheet](https://blog.gitguardian.com/) (30 Dec 2026), useful for hardening this toolkit's workflows.
- **Neon (not on the paid list):** pricing page now offers migration assistance and possible credits for large production migrations. No list-price change seen.
- **Gitar:** the monthly PR review limit notice is still showing on repos; it resets in January per the bot's own comment.

### FOSS alternatives: release check

- **Kodus:** [selfhosted-2.2.19](https://github.com/kodustech/kodus-ai/releases/tag/selfhosted-2.2.19) (30 Dec 2026) — fixes only: whole-conversation caching on Anthropic and CI release fixes.
- The other 14 tracked alternatives have the same latest release as on 29 Dec.

| Project | Stars | License (GitHub) | Latest release |
| --- | --- | --- | --- |
| [microsoft/playwright](https://github.com/microsoft/playwright) | 103,889 | Apache-2.0 | `v1.66.1` (17 Dec 2026) |
| [cypress-io/cypress](https://github.com/cypress-io/cypress) | 51,128 | MIT | `v16.7.0` (22 Dec 2026) |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 96,716 | MIT | `v1.60.0` (24 Dec 2026) |
| [anomalyco/opencode](https://github.com/anomalyco/opencode) | 237,910 | MIT | `v2.7.0` (29 Dec 2026) |
| [The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent) | 17,363 | MIT | `v0.51.0` (30 Nov 2026) |
| [basecamp/kamal](https://github.com/basecamp/kamal) | 14,837 | MIT | `v2.13.0` (18 Dec 2026) |
| [argoproj/argo-cd](https://github.com/argoproj/argo-cd) | 24,938 | Apache-2.0 | `v3.6.7` (15 Dec 2026) |
| [fluxcd/flux2](https://github.com/fluxcd/flux2) | 8,877 | Apache-2.0 | `v2.10.2` (10 Dec 2026) |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | 18,602 | LGPL-2.1 | `v1.190.0` (17 Dec 2026) |
| [qltysh/qlty](https://github.com/qltysh/qlty) | 3,259 | NOASSERTION | `v0.683.0` (28 Dec 2026) |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | 30,432 | AGPL-3.0 | `v3.101.0` (22 Dec 2026) |
| [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) | 32,261 | MIT | `v8.30.1` (20 Mar 2026) |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | 41,509 | Apache-2.0 | `v0.77.0` (1 Dec 2026) |
| [woodpecker-ci/woodpecker](https://github.com/woodpecker-ci/woodpecker) | 8,474 | Apache-2.0 | `v3.21.0` (25 Nov 2026) |
| [kodustech/kodus-ai](https://github.com/kodustech/kodus-ai) | 1,779 | NOASSERTION | `selfhosted-2.2.19` (30 Dec 2026) |

### New and trending

| Project | What it is | Stars | License | Latest release | Source and assessment |
| --- | --- | --- | --- | --- | --- |
| [Hankaws/aperture](https://github.com/Hankaws/aperture) | Deterministic, no-LLM checks on AI agents' pull requests; flags weakened tests and says what it could not check. Runs as a GitHub Action step | 13 | MIT | `v0.58.0` (30 Dec 2026) | Show HN, 30 Dec 2026. Testing / code review; fits WR #9 as a cheap pre-review gate. Very early; watch |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | Autonomous red-team hacking agent | 31,595 | Apache-2.0 | `v2.2.2` (28 Oct 2026) | GitHub daily trending. Security testing; only for systems we own. Not a replacement for a paid tool |
| [amrutp24/toil-radar](https://github.com/amrutp24/toil-radar) | Estimates DevOps toil from git history and GitHub Actions (reverts, hotfixes, flaky CI) and ranks what to automate | 0 | MIT | `v0.6.0` (29 Dec 2026) | Show HN. Could feed the auto-heal work; very early |
| [deskfleet/deskfleet-learning](https://github.com/deskfleet/deskfleet-learning) | Local memory for multi-bot PR reviews | 0 | MIT | `v0.1.3` (29 Dec 2026) | Show HN. Very early |

Product Hunt also listed GitHub Copilot Automations for JetBrains (a GitHub feature, not a new tool), Poolside Desktop Assistant (coding agent) and git-jukebox. GitHub daily trending was dominated by agent-skill collections (cursor/plugins, mattpocock/skills, obra/superpowers, pbakaus/impeccable).

No new WR issue: Aperture-style "weakened test" checks fit inside WR #9 (self-hosted PR reviewer) and WR #10 (Playwright test pack). Nothing today is ready to replace a paid tool.


## Daily scan — 2026-12-31

Scanned by Git-Master. Public facts only. Compared with the 30 Dec 2026 scan. Dates below are America/Denver.

### Tracked tools: pricing, free tiers and API changes

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No public pricing, free-tier or API change found. All nine official pricing pages returned HTTP 200 and their visible text is identical to the 30 Dec snapshots.
- **CircleCI (account note, no amounts):** new Performance-plan welcome emails and a new month-to-month Performance subscription receipt arrived on 30–31 Dec. Details are kept off this public repo; Audrey has been told privately.
- **Vercel (account note, no amounts):** a Pro renewal plus two back-billed usage receipts (mostly Build CPU Minutes for Jun–Aug 2026) arrived on 30 Dec. Build minutes are the cost driver; moving heavy builds to local runners or free CI would cut this.
- **Devin release notes (features, no pricing change):** [25, 28 and 30 Dec entries](https://docs.devin.ai/release-notes/overview) — 1 GB attachments, Devin Review line history and redesigned settings, uncapped Red Teaming scope and bulk fix retests, multi-role members, TOTP setup helper, unified notification settings.
- **GitGuardian blog:** [API key rotation best practices](https://blog.gitguardian.com/) (31 Dec 2026) — relevant to the fleet's key-cleanup work.
- **Changelogs unchanged:** CircleCI, cubic, Octopus blog, Sonar blog, mabl blog and the GitHub Changelog feed.
- **Gitar:** the monthly PR review limit notice is still posting on repos; it resets in January.

### FOSS alternatives: release check

All 15 tracked alternatives have the same latest release as on 30 Dec (see the 30 Dec table; star counts moved by small amounts only, e.g. Playwright 104,034, opencode 238,245, Semgrep 18,621).

### New and trending (last day)

| Project | Area | Stars | License | Latest release | Note |
| --- | --- | --- | --- | --- | --- |
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | Security testing (AI pentester) | 55,845 | AGPL-3.0 | `v3.7.1` (30 Dec 2026) | Reads source, finds attack vectors and runs real exploits against web apps and APIs. GitHub trending today. Closest FOSS match to Devin's paid Red Teaming feature. |
| [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | Orchestration for agents and background jobs | 8,666 | MIT | `v0.123.4` (7 Dec 2026) | Durable workflows; a possible engine for running fleet jobs locally instead of paid CI minutes. |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Agent skills for engineers | 363,325 | MIT | `v1.3.2` (29 Oct 2026) | Trending again; already on the watch list. |

- **Product Hunt (closed or unknown license, watch only):** 0security (open-source AI agents that find and fix security holes; repo to confirm), GitHub Copilot Automations for JetBrains (scheduled AI coding tasks), Tesser (cloud machine per coding agent/worktree), Outpost (build-machine security), Left on README (coding-agent cost tracking), Anvil (train open models with coding agents).
- **Show HN:** Proxmox-GitOps (LXC infrastructure automation for Proxmox VE) — relevant to running everything on Audrey's own hardware.

### Build ideas

- No new WR opened. Shannon fits the existing security-scanning WR scope; WRs #9 and #10 remain the open build items.


## Daily scan — 2027-01-01

Scanned by Git-Master. Public facts only. Compared with the 31 Dec 2026 scan. Dates below are America/Denver.

### Tracked tools: pricing, free tiers and API changes

- **mabl, Octopus Deploy, Devin, Bito, Gitar (Sonar), SonarQube Cloud, CircleCI, cubic, GitGuardian:** No public pricing or free-tier change found. All nine official pricing pages returned HTTP 200 and their visible text is identical to the 31 Dec snapshots.
- **Neon (also tracked):** pricing page unchanged since 31 Dec; no new changelog entry since the previous check.
- **CircleCI API (previously announced change taking effect today):** the [GraphQL Unstable API](https://circleci.com/changelog/deprecation-of-graphql-unstable-api-january-1st-2027/) reaches end of life on 1 Jan 2027 (announced 3 Sep 2026). Cloud integrations using `https://circleci.com/graphql-unstable` must move to the [CircleCI V3 REST API](https://circleci.com/docs/api/v3/), and CircleCI CLI v0 users must upgrade to v1. CircleCI Server is not affected. No use of this endpoint was found in this repository or in GitHub code search across the owner's indexed repositories.
- **Changelogs unchanged:** CircleCI, Devin release notes, Octopus blog, Sonar blog, mabl blog, GitGuardian blog and the GitHub Changelog feed show no new visible entries. The cubic changelog differs only in embedded page data, with no new visible entry.

### FOSS alternatives: release check

- **[OpenHands](https://github.com/OpenHands/OpenHands/releases/tag/v1.60.1):** 96,828 stars, MIT; `v1.60.0` → `v1.60.1` (31 Dec 2026). Bug fixes and maintenance only.
- The other 14 tracked alternatives have the same latest release as on 31 Dec (including Woodpecker CI `v3.21.0` and Kodus `selfhosted-2.2.19`).

### New and trending (last day)

| Project | Area | Stars | License | Latest release | Note |
| --- | --- | --- | --- | --- | --- |
| [google/osv-scanner](https://github.com/google/osv-scanner) | Dependency security scanning | 12,465 | Apache-2.0 | `v2.8.1` (21 Dec 2026) | GitHub trending today. Scans dependencies against OSV data; a free option alongside Trivy for the dependency checks in paid security tools. |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | Evaluation of AI agent skills | 5,568 | Apache-2.0 | `v1.5.0` (15 Dec 2026) | GitHub trending today. Quality gates, security scanning, harness compatibility and semantic overlap checks for agent skills and plugins. |
| [TencentCloud/CubeSandbox](https://github.com/TencentCloud/CubeSandbox) | Sandboxes for AI agents | 13,800 | Not identified by GitHub | `v0.9.1` (22 Dec 2026) | Open-source sandbox platform for running agents; Tencent previewed Cube Sandbox 1.0 on 31 Dec 2026. Check the license before adoption. |
| [AgentlyLabs/OpenFactory](https://github.com/AgentlyLabs/OpenFactory) | AI coding agents and review | 1,610 | MIT | `v1.34.0` (1 Jan 2027) | Already on the watch list; new releases since 31 Dec. One agent builds, another reviews, and a person approves risky steps. |
| [eamodio/code-review-skill](https://github.com/eamodio/code-review-skill) | Code review | 38 | MIT | No release | New on 31 Dec 2026. Multi-angle code-review skill for agents. |
| [PinJinx/FreBot](https://github.com/PinJinx/FreBot) | Code review | 5 | Apache-2.0 | `v0.1.1` (1 Jan 2027) | Local-first AI PR reviewer that tests changes in isolated worktrees, using its own or local models. Too new to adopt. |
| [Devesh-Yadav10/SuiteSentry](https://github.com/Devesh-Yadav10/SuiteSentry) | Testing | 3 | MIT | `v0.2.0` (1 Jan 2027) | Offline CLI that detects missing and newly skipped tests across JUnit XML shards even when CI stays green. |

- **Product Hunt (watch only):** Graphify (shared context for teams and AI coding agents), StarVessel (coding agent that shows what went into each model request), Lucebox (run coding agents on a local machine), VM Bridge (cloud VMs for agents that sleep when idle), Hum (communication between agents).
- **Show HN:** [SilentDiff](https://github.com/cozec/silentdiff) (1 star, MIT, no release) audits an AI coding agent's changes against the request; [Delvy](https://github.com/anshghone44-dotcom/Delvy-demo) gates test integrity and review before agent PRs. Both are early watch items.
- **Hacker News:** a [Codex issue](https://github.com/openai/codex/issues/71902) alleges that Codex Desktop sends raw Git diffs to analytics even with analytics disabled. This is a user report, not independently verified here.

### Build ideas

- No new WR opened. The new code-review tools fit WR #9, and the test-integrity tools relate to WR #10. No new FOSS project found today is a reason to switch away from a paid tool.
