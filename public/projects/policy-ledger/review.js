const goals=[
 ['Frontier freeze','Would frontier development have to stop until safety rules are in place?'],
 ['Independent standards','Does an outside authority set or independently check substantive safety requirements?'],
 ['Incident reporting','Must developers notify an authority when a qualifying event happens?'],
 ['Shutdown power','Can a regulator require a halt or shutdown?'],
 ['Dedicated regulator','Is a dedicated AI safety agency empowered to set standards?'],
 ['AI-led research','Does it prevent AI from independently developing a more capable successor?'],
 ['International agreement','Does it establish shared, binding international constraints?']
]
const meta=[
 ['A reporting law with a gap in coverage','Did the incident reporting rule capture a documented failure?','Reporting system in place · Outcome unknown','0020000',[
 'Publishing a framework does not require developers to pause frontier training.',
 'Large developers set out their own frameworks. The disclosure provision does not require independent safety certification.',
 'Section 22757.13 sets an incident reporting duty. The frontier model definition limits which incidents count.',
 'Disclosure of risk controls does not give the state a general power to shut down a model.',
 'The law uses existing state authorities.','Framework disclosures do not themselves prohibit autonomous research.','California cannot bind other countries through this state rule.'],
 'Compare the number of independently documented qualifying incidents with the number reported on time. Audit excluded cases separately.','The Hugging Face incident fell outside the rule','California’s review says the models involved were outside scope. This is a concrete test of which failures the law captures.',3],
 ['A compute cap without a number','How much could this bill slow automated AI research?','Draft parameters unresolved','1100010',[
 'A share limit and waiting period might slow work. Other frontier development can continue.',
 'Independent verification would check reports beginning October 2028. It does not certify model safety.',
 'Monthly compute disclosures differ from mandatory incident alerts.',
 'A time limit on certain uses is narrower than an emergency shutdown power.',
 'Administrative rulemaking does not create a national AI safety agency.',
 'Section 22757.22 would delay certain model uses after a weight change and limit compute devoted to covered work. The missing values determine the strength of both constraints.',
 'No reciprocal international commitments appear here.'],
 'Measure absolute compute, research automated per unit of compute and days between model releases. Compare trends before and after the cap with a comparable uncovered cohort.','Two values to check at the next amendment','The introduced draft leaves both the percentage cap and the number of waiting days open. A falling share can coexist with rising absolute use.',0],
 ['An emergency stop with a judgment call','Who decides when catastrophic risk is too high to continue?','Conditional suspension proposed','1222010',[
 'The proposed pause depends on a risk finding and would not cover all frontier work.',
 'Section 22757.12.7 would embed independent evaluators at large developers alongside substantive duties.',
 'Section 22757.13 would generally require critical incident reports within 24 hours.',
 'Section 22757.13.7 would authorize an emergency halt. Implementation would still need testing.',
 'A state oversight office would be narrower than a national AI safety regulator.',
 'Continuous human oversight and reporting address unsupervised improvement. Check exceptions for evaluations and which models are covered.',
 'State enforcement would not create an international agreement.'],
 'Measure time from high-risk finding to suspension, independent retest and documented mitigation before restart.','A pause depends on how risk is judged','The text requires suspension when catastrophic risk is no longer negligible. Evaluators would need a consistent test for that threshold.',0],
 ['New York is preparing to enforce disclosure','What will change when the amended law takes effect?','Effective January 1, 2027','0020000',[
 'No general stop on frontier development.','Public frameworks are developer-authored. Disclosing third-party involvement is distinct from requiring it.',
 'Section 1422 specifies incident reporting and an urgent notification duty once effective.','The reporting duty itself gives no emergency stop order.','The law relies on existing authorities.','Publishing a framework alone does not restrict autonomous research.','The rule is domestic.'],
 'Measure timely filings against eligible developers. Check whether disclosures lead to verifiable remediation and lower recurrence.','An enforcement unit is an early signal','New York announced a team before the law takes effect. Check filings after January 1 before evaluating compliance.',2],
 ['A shutdown order has to work in practice','Which AI systems could a federal order actually stop?','Emergency response proposed','0022000',[
 'Operations would continue until intervention.','Federal verification of an order is narrower than independent pre-release assessment.','Covered operators would report specified incidents within 15 days.',
 'Proposed §2220F would authorize proportionate intervention following an incident and require response capabilities.','Existing Homeland Security authorities would administer the response.','Shutdown after an incident does not ban unsupervised research.','No joint international mechanism identified.'],
 'Compare successful shutdown drills with total attempts and measure time to containment. Include operators and internal models outside the threshold in a separate audit.','Internal-only systems can fall outside scope','The introduced definition requires third-party access and sets both computing cost and revenue tests.',0],
 ['Federal review could change state protections','Would the federal floor leave room for stronger state safeguards?','Preemption language needs review','1222000',[
 'Commerce could halt particular activities for imminent risk. That is narrower than a general freeze.','Licensed outside reviewers would check the largest covered developers. Coverage depends on financial thresholds.',
 'The default critical incident reporting window would be 72 hours.','Section 8 would provide a conditional halt power for imminent catastrophic risk.',
 'The federal role would sit within existing institutions.','Independent review is distinct from prohibiting autonomous successor development.','Domestic review does not create reciprocal obligations.'],
 'Track how many developers face outside review, how many adverse findings produce a verified fix and which state rules remain enforceable.','Look at federal and state rules together','Section 9 could limit new state rules covering audits, transparency or reporting. Exceptions matter for any state-by-state comparison.',0]
]
meta.push(['Independent audits start after reporting','What would an outside auditor actually verify?','Audit requirements pending','0220000',[
 'A filing requirement limits operating without disclosure. Frontier development can continue with a current filing.',
 'Section 10(d) requires annual independent compliance audits for large developers. The audit concerns compliance with §10. It does not certify model safety.',
 'Section 15 sets a 72-hour clock. Imminent danger of death or serious injury triggers a 24-hour alert.',
 'No express emergency shutdown order identified in the reviewed act.',
 'IEMA-OHS and the attorney general administer the law through existing offices.',
 'Framework and audit duties do not themselves prevent autonomous successor research.',
 'The alternative federal compliance route in §17 is domestic.'],
 'Count eligible developers, audit reports published and unresolved findings. Check whether the same issues recur in the next audit.','Reporting and audits have different start dates','Incident reporting begins in 2027. Independent compliance audits start in 2028 or 90 days after first qualifying, whichever comes later.',1])
records.forEach((r,i)=>{[r.head,r.question,r.signal,r.cover,r.why,r.measure,r.finding,r.evidence,r.cite]=meta[i];r.i=i})
const status=['No provision found','Partial','Direct']
const tags=['Freeze','Standards','Incidents','Shutdown','Regulator','AI research','Treaty']
const terms=[/\b(freeze|moratorium|pause|suspend|cap|halt|waiting period)\b/i,/\b(audit\w*|independent|evaluat\w*|certif\w*|third.party)\b/i,/\b(incident\w*|report\w*|notif\w*|disclos\w*)\b/i,/\b(shut\s?down|stop|halt|restrict access|suspend|disable)\b/i,/\b(agency|regulator|establish\w*|commission|office)\b/i,/\b(self.improvement|comput\w*|weights|autonom\w*|successor|research|oversight)\b/i,/\b(international|bilateral|china|treaty|cross.border)\b/i]
function scan(text){
 const hits=terms.map((rx,i)=>{const line=text.split(/(?<=[.!?])\s+|\n+/).find(x=>rx.test(x));if(!line)return null;const at=Math.max(0,line.search(rx)-60);return {goal:goals[i][0],excerpt:(at?'…':'')+line.slice(at,at+200)+(line.length>at+200?'…':'')}}).filter(Boolean)
 const flags=[]
 if(/_{2,}|\[TBD\]|to be determined/i.test(text))flags.push('An open parameter appears in the text. Check later versions before estimating its effect.')
 if(/except|unless|excluding|exempt|outside|not apply|does not|shall not|only if/i.test(text))flags.push('Review exceptions, scope and negations before interpreting duties.')
 if(/per ?cent|%|million|billion|(?:\d|_{2,})\s*(hours?|days?)|operations/i.test(text))flags.push('Check thresholds, units, covered entities and when any clock starts.')
 return {hits,flags}
}
