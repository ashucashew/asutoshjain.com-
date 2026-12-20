---
title: "Can Data Center Opposition Slow Frontier AI?"
subtitle: "Local backlash against data centers is surging. It is still an unreliable and poorly aimed AI safety lever."
date: 2026-11-22
substack: https://ashujain17.substack.com/p/can-data-center-opposition-slow-frontier
cover: /images/covers/data-center-opposition.webp
coverAlt: "Painting of a crowded, dimly lit county meeting at night: a man at the microphone pleads with tired council members seated behind a glowing model of a data center campus, while cranes light up a real one under construction outside the window"
---

Prominent figures in the AI safety community favor slowing frontier AI development until safety and governance catch up.[^1] One way to do so runs through physical infrastructure. A main driver of frontier AI progress is compute (the training compute behind frontier models has grown roughly four- to fivefold a year),[^2] and that compute lives in data centers. Meanwhile, local opposition to data centers in the US has been surging: Data Center Watch counts at least 75 US projects, worth about $130 billion, blocked or delayed in the first quarter of 2026 alone.[^3] So if AI progress requires data centers, and data centers are getting harder to build, could riding this wave of opposition be a good way to pace the frontier?

For the most part, no. US data center opposition is an unreliable and poorly aimed AI safety lever, for two main reasons. First, it mostly costs developers time and money, not compute: building more data center capacity is worth far more than what addressing or routing around opposition costs. Second, even if it did tighten compute, it would hit the wrong part of the system, because the best-funded frontier labs would be the last to be squeezed.

## Opposition costs time, not compute

Let's start with the incentives for data center developers. Data center capacity is extremely valuable right now, with leases worth about $30–50 billion per gigawatt over 15–20 years, or roughly $1.5–3.3 billion per gigawatt per year.[^4] Bringing a 1 GW data center online a year earlier brings forward that much lease revenue, so it is worth paying a premium to build quickly. Generating power on site, rather than waiting years for a grid connection, costs about $100–165 per megawatt-hour, against $90–95 from the grid.[^5] A back-of-the-envelope calculation puts the extra cost of a year of off-grid power for a 1 GW campus at about $50–650 million, a fraction of a year's lease revenue.[^6]

To be fair, opposition does impose real delays. Where they can be measured, they run about eight to fifteen months. Stokes County, North Carolina, re-approved a campus about eight months after a lawsuit voided its rezoning; Hermantown, Minnesota, approved Google's project about a year after the developer paused; and Coweta County, Georgia, took fifteen months, including a six-month moratorium, to approve Prologis's $17 billion Project Sail.[^7] But headline counts of "blocked" projects measure losses at the top of a development funnel. Roughly 700–780 GW of US capacity has been publicly proposed; about 430 GW is in active pipelines; about 200 GW has signed utility or construction agreements; 60–80 GW is under construction; and 25–40 GW is delivered each year.[^8] Projects drop out for many reasons: no tenant, no grid connection, no financing and, increasingly, local opposition. More opposition will kill more sites. But because developers propose far more capacity than tenants and chips can fill, demand from a lost site can usually move to another. A lost site is usually a lost option, not lost capacity. Opposition slows the buildout only if it destroys that surplus faster than developers can replace it.

Meanwhile, the industry as a whole keeps accelerating. Wood Mackenzie reports US capacity under construction rising from about 44 GW at the end of March 2026 to nearly 80 GW three months later.[^9] By my rough estimate, the AI chips shipped worldwide in 2027 will need 30–45 GW of new capacity, against SemiAnalysis's forecast of 43–51 GW of new data center capacity worldwide.[^10] The estimates are uncertain and the ranges overlap, but if data centers keep pace with chip supply, opposition delays empty buildings rather than compute.

## Even a stronger backlash has workarounds

Most of today's in-flight projects cleared local approval before the backlash peaked. The question, then, is whether far stronger opposition could push the industry off pace. Probably not. Developers have many workarounds, and the federal government is likely on their side.

For one, developers can route around opposition. Projects blocked locally often proceed another way: through a lawsuit and settlement (Saline Township, Michigan, now under construction for OpenAI and Oracle), through a different government (Project Blue, approved by Pima County, Arizona, after Tucson said no), or simply after a delay (Hermantown).[^11] And where opposition is high in populated areas, developers move to remote land and make their own power. Amazon's GW Ranch in Pecos County, Texas, will run on 7.65 GW of its own gas generation, "off-grid initially,"[^12] and SemiAnalysis expects more than 40 GW of US data centers to use on-site power by 2028.[^13]

If developers can't route around opposition, they can address opponents' grievances directly. Kansas and Oregon have adopted rules that make large data centers pay their own grid costs; Microsoft has pledged to pay rates covering its infrastructure; and developers offer sizable community-benefit packages, from about $14 million in Saline Township's settlement to $165 million proposed in Hazle Township, Pennsylvania.[^14] These measures don't always win the vote (Hanover County, Virginia, rejected Tract's project despite a $15 million water offer), and some problems persist, such as low-frequency hum that falls outside standard noise rules.[^15] But every fix reduces opposition without reducing compute, which is what matters for pacing the AI frontier.

And if opposition grew strong enough that routes narrowed everywhere, Washington has a strong incentive to keep the buildout going: it treats AI infrastructure as central to maintaining a lead over China.[^16] Even without new legislation, it can open federal land to data centers and approve more capacity abroad. In July 2026, the Commerce Department gave approved UAE entities license-free access to advanced chips.[^17]

Compute gains, then, are unlikely to be slowed much by opposition. Developers have many backup options, the value of capacity dwarfs the cost of workarounds, and federal policy backs the buildout and has every incentive to keep backing it.

## Aimed at the wrong target

Now suppose everything above failed: backup options didn't work out, opponents' grievances couldn't be bought off, and Washington didn't step in. One problem would remain. Even if compute capacity did tighten, frontier AI progress would likely continue, and with it the risks safety advocates worry about.

Frontier labs, among the best-funded companies in the world, can outbid everyone for compute. OpenAI, Anthropic, Meta, Google, Microsoft and Amazon are all in the market for gigawatt-scale leases,[^18] and they have the money to outcompete smaller developers, inference providers and academic users for whatever capacity remains.

Even if frontier labs couldn't secure as much compute as they wanted, frontier progress would continue. Compute is only one of three pillars of AI progress; the other two, algorithms and data, could keep driving progress even with compute held constant. Algorithmic efficiency improves roughly threefold a year by Epoch's estimate (other estimates range from two- to sixfold),[^19] and reinforcement learning generates much of its own training data through rollouts that, like inference, can run across many smaller sites.[^20] Gains also compound: more efficient models let researchers run more experiments on the same compute budget.

Finally, a data center brake would apply only in the US, while the frontier is global. China already has about 24 GW of operating data center capacity and roughly 50 GW more planned or under construction,[^21] and the rest of the world is growing too. A US-only brake can't pace a global frontier, and it may shift that frontier toward China.

Data center opposition, then, is not an effective lever for pacing the frontier. There is, however, a narrow shared interest. Secrecy is one of the most common grievances among data center opponents: residents often don't learn who a project is for, or how much power and water it will use, until late in the process. St. Charles, Missouri, faced nondisclosure agreements and an unnamed end user; Hermantown officials met with Google for more than a year before the project was made public, and residents sued over closed meetings; Howell Township, Michigan, was told only of a "Fortune 100" company; and in Indianapolis's Franklin Township, a city councilor had signed a nondisclosure agreement.[^22] Requiring developers to disclose the operator, end user and scale of a project when they apply would help residents. It would also modestly help safety, by making large clusters visible.

Beyond that, the safety policy community would do better to focus on tools that target the actual risk, such as compute thresholds and reporting, know-your-customer rules for compute providers, and export controls.[^23] Joining the data center backlash could also invite accusations of astroturfing, which could weaken the AI safety community's standing in Washington.

## Conclusion

US data center opposition is not an effective AI safety lever. Developers have fallback options and can pay down opponents' grievances, the industry needs only enough capacity to house the chips being made, and federal policy backs the buildout. Even if compute did tighten, frontier labs would be best placed to secure it, and progress would continue through better algorithms and data.

Safety advocates should not invest in data center opposition as a brake. Their effort is better spent on targeted compute governance, cooperating with local opponents only where interests genuinely coincide, as on disclosure, and without tying the safety case to zoning fights. Backlash is a real force on where compute is built and who can afford to build it, but not on whether frontier AI advances.

<aside class="note">

*A note on sources and limitations.* The case examples come from a review of about 50 large contested projects and the 68 projects named in Data Center Watch's free weekly briefings (February 2025–July 2026), built from news coverage, local government records and developer statements. They illustrate how developers respond to opposition; they are not a representative sample, and they lean toward large, well-publicized fights. Capacity, pipeline and chip figures come from industry trackers and forecasts that use different definitions and often disagree, so they are presented as rough ranges. SemiAnalysis and Data Center Watch were used only in their public portions, and Data Center Watch does not publish its definitions of "blocked" or "delayed." <!-- TODO from Google Doc: ADD whether Data Center Watch replied to your email. --> Finally, there is no counterfactual: the buildout might be faster still without opposition.

</aside>

[^1]: Future of Life Institute, "Pause Giant AI Experiments: An Open Letter" (March 2023), which calls on AI labs to "pause for at least 6 months the training of AI systems more powerful than GPT-4" and on governments to impose a moratorium if labs do not. <https://futureoflife.org/open-letter/pause-giant-ai-experiments/>

[^2]: Epoch AI, "Training Compute of Frontier AI Models Grows by 4–5x per Year." <https://epoch.ai/blog/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year>

[^3]: Data Center Watch, "Q1 2026: Data Center Watch Report." <https://datacenterwatch.org/q1-2026>

[^4]: SemiAnalysis, "Datacenters 2027: The Year of Acceleration" (October 2026), public portion. <https://newsletter.semianalysis.com/p/datacenters-2027-the-year-of-acceleration>. Annual figure is total contract value divided by lease term.

[^5]: Rabobank, "The Sprint: Data Centers Are Building a Parallel Energy System in the US." <https://www.rabobank.com/knowledge/d011524694-the-sprint-data-centers-are-building-a-parallel-energy-system-in-the-us>

[^6]: A premium of $5–75 per MWh × about 8.76 million MWh a year (1 GW × 8,760 hours) ≈ $44–657 million. This is an upper bound, since campuses do not run at full load all year.

[^7]: Stokes County: WHQR, ["Stokes County Voids Data Center Rezoning after Lawsuit"](https://www.whqr.org/2026-04-14/stokes-county-voids-data-center-rezoning-after-lawsuit) (April 14, 2026); WFAE, ["Inside Stokes County's Latest Vote on the Project Delta Data Center"](https://www.wfae.org/2026-09-15/inside-stokes-countys-latest-vote-on-the-project-delta-data-center) (September 15, 2026). Hermantown: KAXE, ["Data Center Developer Pulls Permits from Hermantown Agendas"](https://www.kaxe.org/local-news/2025-11-17/data-center-developer-pulls-permits-from-hermantown-agendas) (November 17, 2025); MPR News, ["Hermantown Approves Controversial Google Data Center during Late-Night Meeting"](https://mprnews.org/story/2026/10/31/hermantown-approves-controversial-google-data-center-during-late-night-meeting) (October 31, 2026). Project Sail: Atlanta Journal-Constitution, ["Coweta Votes to Turn This 800-Acre Forest into $17B Data Center Campus"](https://www.ajc.com/business/2026/04/coweta-votes-to-turn-this-800-acre-forest-into-17b-data-center-campus) (April 2026); [DeSmog](https://www.desmog.com/2025/08/20/georgia-county-puts-off-key-data-center-vote-after-public-backlash/) (August 20, 2025) on the 180-day moratorium.

[^8]: Publicly proposed: Aurora Energy Research figure cited in SynMax, ["Placing the Bust"](https://blog.synmax.com/vulcan/placing-the-bust-why-the-ai-infrastructure-glut-lands-on-silicon). Pipeline, signed agreements and capacity under construction: Wood Mackenzie, [US data center pipeline release](https://www.woodmac.com/press-releases/us-data-centre-additions-return-to-growth-in-q2-2026-as-developers-push-construction-and-pipeline-continues-to-expand2) (Q3 2026). Annual deliveries: SemiAnalysis's forecast of about 38 GW of US IT capacity in 2027 (note 4), against lower estimates from skeptics (SynMax).

[^9]: Wood Mackenzie (note 8). Part of the increase may reflect delayed disclosure; Wood Mackenzie also revised its first-quarter figures upward.

[^10]: Author's estimate: JPMorgan's forecast of about 23 million AI accelerators shipped in 2027 × an assumed 1.0–2.4 kW per accelerator, including server and facility overhead. Data center additions: SemiAnalysis (note 4), which raised its 2027 global forecast from 43 GW to about 51 GW.

[^11]: Saline Township: [Planet Detroit](https://planetdetroit.org/2025/12/saline-data-center-settlement-challenge/) (December 2025); [Michigan Public](https://www.michiganpublic.org/economy/2025-10-30/massive-data-center-project-announced-for-michigan) (October 30, 2025). Project Blue: [KOLD](https://www.kold.com/2026/01/09/two-southern-arizona-data-centers-move-forward-so-do-fights-over-power-water-growth/) (January 9, 2026). Amazon Web Services, the prospective operator, withdrew in December 2025, and no replacement tenant has been confirmed (KOLD, December 2, 2025). Public records do not show whether committed demand preceded these approvals or followed them.

[^12]: Construction Review Online, ["Amazon Backs 7.65-GW Gas Plant in Texas to Power New AI Data Center Campus."](https://constructionreviewonline.com/amazon-backs-7-65-gw-gas-plant-in-texas-to-power-new-ai-data-center-campus/)

[^13]: SemiAnalysis, ["US Grid Constraints: Towards 40GW+ of Behind-the-Meter Datacenters,"](https://newsletter.semianalysis.com/p/us-grid-constraints-towards-40gw) public portion.

[^14]: Kansas: [Data Center Watch briefing](https://datacenterwatch.substack.com/p/briefing-11142025) (November 14, 2025). Oregon POWER Act: [Data Center Watch briefing](https://datacenterwatch.substack.com/p/briefing-13062025) (June 13, 2025). Microsoft: [Data Center Watch briefing](https://datacenterwatch.substack.com/p/briefing-01162026) (January 16, 2026). Saline Township settlement terms: Planet Detroit (note 11). Hazle Township: [Times Leader](https://www.timesleader.com/news/1746909/project-hazlenut-developer-anounces-165-million-community-benefits-package-proposal).

[^15]: Hanover County: [Richmond BizSense](https://richmondbizsense.com/2026/05/28/hanover-supervisors-reject-data-center-project-on-mountain-road/) (May 28, 2026). Noise: [Potomac Local](https://www.potomaclocal.com/2025/06/11/data-center-noise-still-shakes-homes-in-great-oak-county-slow-to-act) (June 11, 2025); Planetizen, ["A Noise Limit on Data Centers Is Only as Good as Its Measurement."](https://www.planetizen.com/features/138741-noise-limit-data-centers-only-good-its-measurement)

[^16]: The White House, "America's AI Action Plan" (July 23, 2025), and Executive Order "Accelerating Federal Permitting of Data Center Infrastructure" (July 23, 2025). Summary: [Data Center Frontier](https://www.datacenterfrontier.com/machine-learning/article/55305406/how-the-white-houses-executive-order-and-ai-action-plan-might-reshape-u-s-data-center-development).

[^17]: Federal land: the July 2025 executive order directs the Departments of Energy, the Interior and Defense to identify federal sites for large data centers (note 16; [White & Case summary](https://www.whitecase.com/insight-alert/trump-administration-issues-executive-order-streamline-data-center-development)). UAE: Morgan Lewis, ["BIS Upgrades UAE Export Control Status, with AI Chip Access Limited to Approved Entities"](https://www.morganlewis.com/pubs/2026/07/bis-upgrades-uae-export-control-status-with-ai-chip-access-limited-to-approved-entities) (July 2026).

[^18]: SemiAnalysis (note 4).

[^19]: Anson Ho et al., ["Algorithmic Progress in Language Models"](https://epoch.ai/publications/algorithmic-progress-in-language-models) (Epoch AI, 2024); range from the [International AI Safety Report 2026](https://arxiv.org/pdf/2602.21012).

[^20]: On splitting training across sites, see Epoch AI, ["Could Decentralized Training Solve AI's Power Problem?"](https://epoch.ai/publications/could-decentralized-training-solve-ais-power-problem)

[^21]: SemiAnalysis, China Datacenter Model (September 2026), as reported in AI Weekly, ["SemiAnalysis Pegs China's Operational AI Compute at 24GW vs US 56GW, With Another 50GW Under Construction"](https://aiweekly.co/alerts/semianalysis-pegs-chinas-operational-ai-compute-at-24gw-vs-us-56gw-with-another); and [The Next Web](https://thenextweb.com/news/bytedance-data-centre-fifth-china-capacity-semianalysis).

[^22]: St. Charles: [KCUR](https://www.kcur.org/housing-development-section/2025-09-08/google-missouri-data-center-st-charles) (September 8, 2025). Hermantown: [MPR News](https://www.mprnews.org/story/2026/04/29/hermantown-residents-sue-to-block-proposed-google-data-center) (April 29, 2026). Howell Township and Franklin Township: [Data Center Watch briefing](https://datacenterwatch.substack.com/p/briefing-09262025) (September 26, 2025).

[^23]: Girish Sastry, Lennart Heim et al., ["Computing Power and the Governance of Artificial Intelligence"](https://www.governance.ai/research-paper/computing-power-and-the-governance-of-artificial-intelligence) (GovAI, 2024); Janet Egan and Lennart Heim, ["Oversight for Frontier AI through a Know-Your-Customer Scheme for Compute Providers"](https://www.governance.ai/research-paper/oversight-for-frontier-ai-through-kyc-scheme-for-compute-providers) (GovAI, 2023).
