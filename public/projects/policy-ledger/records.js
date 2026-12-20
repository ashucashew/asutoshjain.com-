const records=[
 {
  "id": "SB 53",
  "title": "Transparency in Frontier Artificial Intelligence Act",
  "state": "California",
  "stage": "In force",
  "asof": "2026-12-20",
  "history": "Signed September 29, 2025 as Chapter 138. Effective January 1, 2026. The proposed AB 1 expansion is separate.",
  "requirements": "Covered developers publish model reports and generally notify Cal OES of critical incidents within 15 days of discovery. Imminent danger of death or serious physical injury requires notice to an appropriate authority within 24 hours. Large developers must publish and follow a risk framework. The attorney general can seek up to $1 million per violation by a large developer (§§ 22757.12–15).",
  "limits": "The law uses a training threshold above 10²⁶ operations, including material modifications (§ 22757.11(i)). California’s review says the July 2026 Hugging Face incident fell outside mandatory reporting based on OpenAI’s account of model scope (p. 55, note 69). The review did not find a violation of the reporting duty.",
  "observed": "Cal OES has a confidential reporting portal. Anthropic published a compliance framework. These show implementation, but neither establishes that catastrophic risk fell.",
  "next": "Check the annual aggregate incident report to the legislature and governor starting January 1, 2027 (§ 22757.13(g)). Compare reviewed incidents with independently documented incidents outside the threshold.",
  "sources": [
   {
    "name": "California Legislature · SB 53, Chapter 138",
    "url": "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53"
   },
   {
    "name": "Cal OES · Reporting portal",
    "url": "https://www.caloes.ca.gov/office-of-the-director/operations/homeland-security/california-cybersecurity-integration-center/transparency-in-frontier-ai-act-reporting/"
   },
   {
    "name": "Anthropic · Compliance framework",
    "url": "https://www.anthropic.com/news/compliance-framework-SB53"
   },
   {
    "name": "California GovOps · p. 55, note 69 (PDF p. 56)",
    "url": "https://www.govops.ca.gov/wp-content/uploads/sites/11/2026/11/FINAL_-AI-Safety-in-2026-and-Beyond-v2.pdf#page=56"
   },
   {
    "name": "OpenAI · Internal risk assessment, p. 5",
    "url": "https://cdn.openai.com/trust-and-transparency/oai_internal-use-catastrophic-risk-assessments_2026_2.pdf#page=5"
   },
   {
    "name": "California attorney general · Proposed AB 1",
    "url": "https://oag.ca.gov/node/633977"
   }
  ]
 },
 {
  "id": "SB 27",
  "title": "Keeping Human Control of AI Act",
  "state": "California",
  "stage": "Introduced",
  "asof": "2026-12-20",
  "history": "Introduced Dec 7, 2026 for 2027–28. Sent to Senate Rules for assignment. The Dec 8 record permits action from Jan 7, 2027.",
  "requirements": "Developers with over $1B in qualifying frontier development expenses over 12 months, including affiliates, would disclose monthly compute use, cap the share for covered R&D and restrict use after model weights change (§§22757.11, .20, .22).",
  "limits": "The cap percentage and waiting period in days are blank in §22757.22. Training, evaluation, customer service and safety uses can continue during the wait. Independent report verification would start Oct 1, 2028.",
  "observed": "No effect to measure yet. A share cap can allow absolute R&D compute to grow if total compute grows.",
  "next": "Check each amendment for the missing values. If enacted, compare total R&D compute with its share and track the interval between model updates.",
  "sources": [
   {
    "name": "Introduced text · §§22757.20–23",
    "url": "https://legiscan.com/CA/text/SB27/2027"
   },
   {
    "name": "California Legislature · original text",
    "url": "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB27"
   },
   {
    "name": "LegiScan · actions",
    "url": "https://legiscan.com/CA/bill/SB27/2027"
   },
   {
    "name": "Sen. Becker · introduction",
    "url": "https://sd13.senate.ca.gov/news/press-release/december-7-2026/senator-becker-introduces-first-its-kind-legislation-to-ensure"
   },
   {
    "name": "Humans in Control · California",
    "url": "https://humansincontrol.org/state/california/"
   }
  ]
 },
 {
  "id": "AB 1",
  "title": "ASSURE Act",
  "state": "California",
  "stage": "Introduced",
  "asof": "2026-12-20",
  "history": "Introduced Dec 7, 2026 for 2027–28. The Dec 8 record allows a committee hearing from Jan 7, 2027. No hearing date confirmed.",
  "requirements": "Covered developers would maintain continuous human oversight and suspend use and release when catastrophic risk is no longer negligible. Critical incidents would generally be reported in 24 hours, with one hour for imminent danger of death or serious physical injury. The state could order an emergency halt (§§22757.12.3, .13, .13.7).",
  "limits": "The bill would lower the model threshold from above 10²⁶ to above 10²⁵ training operations and add a separate dangerous-capabilities route. It excludes developers below $10M of qualifying annual spend. Embedded evaluators apply above $100M (§§22757.11, .12.7).",
  "observed": "No outcomes under this proposal yet. Reports under existing California law cannot establish that AB 1 caused safer releases.",
  "next": "Watch how amendments define acceptable risk. If enacted, track whether adverse evaluations trigger a pause, mitigation and retest before resumption.",
  "sources": [
   {
    "name": "Introduced text · §§22757.11–13.7",
    "url": "https://legiscan.com/CA/text/AB1/id/3470026"
   },
   {
    "name": "California Legislature · original text",
    "url": "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1"
   },
   {
    "name": "LegiScan · actions",
    "url": "https://legiscan.com/CA/bill/AB1/2027"
   },
   {
    "name": "Assemblymember Bauer-Kahan · introduction",
    "url": "https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform"
   },
   {
    "name": "Humans in Control · California",
    "url": "https://humansincontrol.org/state/california/"
   }
  ]
 },
 {
  "id": "RAISE Act",
  "title": "Responsible AI Safety and Education Act",
  "state": "New York",
  "stage": "Enacted",
  "asof": "2026-12-20",
  "history": "Signed December 19, 2025. S8828, signed March 27, 2026 as Chapter 96, rewrote the law and set January 1, 2027 as the effective date. S10731 is a separate proposal.",
  "requirements": "Covered developers must publish model reports and generally report critical incidents to the Department of Financial Services within 72 hours of determination or sufficient facts for reasonable belief. Imminent danger of death or serious physical injury requires notice to an appropriate authority within 24 hours. Large developers must publish and follow a risk framework (§§ 1421–22).",
  "limits": "Coverage requires over 10²⁶ training operations. The large developer test adds more than $500 million in prior-year group revenue (§ 1420). Reporting third-party involvement does not guarantee an independent audit.",
  "observed": "On November 17, 2026, the state attorney general announced the ASSET enforcement unit. This is preparation. The developer obligations are not yet in force, so no effect on safety can be attributed to enforcement.",
  "next": "After January 1, 2027, check the state’s list of large developers that filed disclosures (§ 1428(6)). Annual aggregate incident reporting starts January 1, 2028 (§ 1422(7)).",
  "sources": [
   {
    "name": "NY State Senate · S8828, Chapter 96",
    "url": "https://www.nysenate.gov/legislation/bills/2025/S8828"
   },
   {
    "name": "NY General Business Law · § 1422",
    "url": "https://www.nysenate.gov/legislation/laws/GBS/1422"
   },
   {
    "name": "NY attorney general · ASSET unit",
    "url": "https://ag.ny.gov/press-release/2026/attorney-general-james-announces-creation-ai-safety-standards-enforcement-and"
   },
   {
    "name": "NY governor · Original enactment",
    "url": "https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-require-ai-frameworks-ai-frontier-models"
   },
   {
    "name": "NY State Senate · Proposed S10731",
    "url": "https://www.nysenate.gov/legislation/bills/2025/S10731"
   }
  ]
 },
 {
  "id": "H.R. 9917",
  "title": "AI Kill Switch Act",
  "state": "Federal",
  "stage": "Introduced",
  "asof": "2026-12-20",
  "history": "Introduced July 23, 2026 in the 119th Congress. Referred to the House Cybersecurity and Infrastructure Protection Subcommittee July 24.",
  "requirements": "Under proposed §2220F(b)–(c), covered operators would have to stop inference, restrict access or shut down systems when ordered. They must report covered incidents within 15 days. Homeland Security could order a proportionate response after a covered incident and must verify compliance.",
  "limits": "Initial scope includes third-party services with development compute valued above $100M and at least $500M in prior-year gross revenue from the technology, including affiliates. Thresholds are revisable. Internal-only systems fall outside that scope.",
  "observed": "No orders can be attributed to this proposal yet. Having a shutdown capability alone does not demonstrate that a live system will stop.",
  "next": "Watch for amendments or reintroduction. If enacted, examine order-to-shutdown time and independent evidence of successful containment.",
  "sources": [
   {
    "name": "GovInfo · §2, proposed §2220F",
    "url": "https://www.govinfo.gov/content/pkg/BILLS-119hr9917ih/xhtml/BILLS-119hr9917ih.html"
   },
   {
    "name": "LegiScan · actions",
    "url": "https://legiscan.com/US/bill/HB9917/2025"
   },
   {
    "name": "Humans in Control · Reality Check sources",
    "url": "https://humansincontrol.org/realitycheck/"
   }
  ]
 },
 {
  "id": "H.R. 9925",
  "title": "FRONTIER Act",
  "state": "Federal",
  "stage": "Introduced",
  "asof": "2026-12-20",
  "history": "Introduced July 23, 2026 in the 119th Congress and referred to the House Energy and Commerce and Science, Space, and Technology committees.",
  "requirements": "Above 10²⁶ training operations, covered frontier developers would generally report critical incidents within 72 hours. Very large developers would retain licensed independent reviewers. Commerce could halt development, deployment or internal use for imminent catastrophic risk (§§2, 4, 5, 8).",
  "limits": "Ongoing independent review requires over $5B in revenue and at least $10B in AI development spending over 36 months, including affiliates. Section 9 could displace new state transparency, audit and reporting obligations, with exceptions.",
  "observed": "No effects attributable to this bill yet. A federal review requirement could coexist with reduced state authority in covered areas.",
  "next": "Compare §9 with state requirements after each amendment. If enacted, track the developers reviewed, risks flagged and corrective actions verified.",
  "sources": [
   {
    "name": "GovInfo · §§2, 4, 5, 8, 9",
    "url": "https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/xhtml/BILLS-119hr9925ih.html"
   },
   {
    "name": "LegiScan · actions",
    "url": "https://legiscan.com/US/bill/HB9925/2025"
   },
   {
    "name": "Humans in Control · Reality Check sources",
    "url": "https://humansincontrol.org/realitycheck/"
   }
  ]
 },
 {
  "id": "SB 315",
  "title": "Artificial Intelligence Safety Measures Act",
  "state": "Illinois",
  "stage": "Enacted",
  "asof": "2026-12-20",
  "history": "Signed July 6, 2026 as Public Act 104-0538. Effective January 1, 2027 (§99). The framework and audit duties begin later (§10).",
  "requirements": "Frontier developers must report critical incidents to IEMA-OHS and the attorney general within 72 hours of learning enough for reasonable belief. Imminent danger of death or serious injury triggers a 24-hour alert to an appropriate authority (§15). Large developers must retain annual independent compliance auditors from January 1, 2028 or 90 days after first qualifying, whichever is later (§10(d)).",
  "limits": "Models must exceed 10²⁶ training operations, including material changes. Large developers also exceed $500M in prior-year group revenue (§5). Audits test §10 compliance. The law gives no express emergency shutdown power. For specified large-developer violations, the attorney general can seek up to $1M initially and $3M per later violation (§25).",
  "observed": "The act has been signed. As of December 20, 2026 the reporting and audit duties have yet to take effect, so their impact cannot be measured.",
  "next": "Check the public list of large-developer filings from 2027 (§18(f)). From 2028, compare redacted audits published within 30 days of receipt with subsequent corrections (§10(d)(4)). The first aggregate report to state leaders is due January 1, 2029 (§15(g)).",
  "sources": [
   {
    "name": "Illinois General Assembly · Public Act 104-0538",
    "url": "https://ilga.gov/Documents/Legislation/PublicActs/104/PDF/104-0538.pdf"
   },
   {
    "name": "Independent audit requirements · §10(d), pp. 8–10",
    "url": "https://ilga.gov/Documents/Legislation/PublicActs/104/PDF/104-0538.pdf#page=8"
   },
   {
    "name": "Illinois General Assembly · SB 315 history",
    "url": "https://ilga.gov/ftp/legislation/104/BillStatus/HTML/10400SB0315.html"
   },
   {
    "name": "Illinois governor · Signing announcement",
    "url": "https://gov-pritzker-newsroom.prezly.com/s/707f6d37-36ea-46db-b9bb-c2fdae5081e3"
   }
  ]
 }
];
