// IDs follow the original record order so that existing local notes keep their references.
const dossiers=[
{
 scope:'Foundation models above 10²⁶ training operations, including material modifications. Large developer duties add a prior-year revenue test above $500M.',
 clock:'15 days after discovery of a critical incident. Notify the appropriate authority within 24 hours for imminent risk of death or serious physical injury.',
 review:'Large developers publish their own risk frameworks. No mandatory external certification of model safety identified.',
 power:'California’s attorney general may pursue up to $1M per specified violation by a large developer. The reporting provision does not itself authorize an emergency stop.',
 pinpoint:'§§22757.11–15',dates:[['Sep 29, 2025','Signed as Chapter 138.'],['Jan 1, 2026','Reporting obligations took effect.'],['Nov 2026','State review documents a model-scope gap.',3],['Jan 1, 2027','First annual aggregate reporting checkpoint under §22757.13(g).']],
 risk:'A low report count could reflect narrow definitions or underreporting. Check the denominator of eligible incidents before interpreting it.',
},
{
 scope:'Above $1B in qualifying R&D-related expenditure over the preceding 12 months across the developer and affiliates.',
 clock:'Monthly visibility reports. For developers already qualifying, first publication by May 5, 2027 if enacted as drafted. No new critical incident clock here.',
 review:'Independent verification of the visibility report would start October 1, 2028. Verification of a report is narrower than testing a model.',
 power:'The attorney general could pursue civil relief. The percentage of global revenue in the fine formula is unspecified, alongside fixed-dollar amounts in §22757.23.',
 pinpoint:'§§22757.11, .20–.23',dates:[['Dec 7, 2026','Introduced for the 2027–28 session.',2],['Apr 1, 2027','Draft start for compute and waiting limits, subject to qualification.'],['May 5, 2027','First proposed monthly reporting deadline for existing qualifying developers.'],['Oct 1, 2028','Independent verification would begin.']],
 risk:'A developer could reduce the fraction of compute spent on R&D while increasing the absolute amount. Also track gains in research efficiency.',
},
{
 scope:'Above 10²⁵ training operations or qualifying dangerous capabilities, including reasonably likely capabilities. Excludes developers below $10M in qualifying spending over 12 months.',
 clock:'24 hours from facts supporting reasonable belief. One hour to alert the appropriate authority when imminent danger of death or serious physical injury is discovered.',
 review:'State-assigned embedded evaluators for large developers above $100M qualifying spend. Active and continuous human oversight would also be required.',
 power:'The state could order an emergency halt. Developers must suspend use and release when catastrophic risk is no longer negligible. The revenue-based percentages in the penalty formula remain open.',
 pinpoint:'§§22757.11–.14',dates:[['Dec 7, 2026','Introduced for the 2027–28 session.',2],['Jan 7, 2027','Earliest committee date in the record. No hearing confirmed.',2],['Next amendment','Recheck the definition of dangerous capabilities and the one-hour trigger.']],
 risk:'A higher count of reported incidents after expanding eligibility could reflect better visibility. Compare the same set of models over time.',
},
{
 scope:'Above 10²⁶ training operations. Large developer duties add prior-year group revenue above $500M.',
 clock:'72 hours from determination or sufficient facts for reasonable belief. A 24-hour urgent alert applies for imminent danger of death or serious physical injury.',
 review:'Framework and model disclosures. Describing third-party involvement does not require an independent audit.',
 power:'The attorney general may seek up to $1M for a first specified violation and $3M for each subsequent violation by a large developer (§1427).',
 pinpoint:'§§1420–22, 1427–28',dates:[['Dec 19, 2025','Original measure signed.',3],['Mar 27, 2026','Amendment S8828 signed as Chapter 96.'],['Nov 17, 2026','Attorney general announced the ASSET unit.',2],['Jan 1, 2027','Revised developer duties take effect.'],['Jan 1, 2028','First annual aggregate incident report due.',1]],
 risk:'Administrative readiness is not a measure of compliance. Check the number and coverage of actual filings after the effective date.',
},
{
 scope:'Initial tests include third-party service access, development compute valued above $100M, and at least $500M prior-year gross revenue from the technology, including affiliates.',
 clock:'15 days after becoming aware of a covered incident. Check the specific incident categories and testing exclusion in the proposed definition.',
 review:'Homeland Security would verify compliance with orders. No universal independent pre-release test identified.',
 power:'Proportionate orders may include suspending access or shutting down the technology. Maximum daily civil penalties of $2M generally and $20M for violations of subsection (c).',
 pinpoint:'Proposed §2220F(b)–(d), (f)',dates:[['Jul 23, 2026','Introduced in the House.',1],['Jul 24, 2026','Referred to the Cybersecurity and Infrastructure Protection Subcommittee.',1],['End of 119th Congress','Check for passage or a new bill number if reintroduced.']],
 risk:'A successful drill may miss outages, disconnected copies or failures during actual operation. Require a verification method and a realistic exercise.',
},
{
 scope:'Above 10²⁶ training operations. The higher review tier also requires over $5B in revenue and at least $10B AI development spending over 36 months, including affiliates.',
 clock:'72 hours after facts supporting reasonable belief. For imminent danger of death or serious physical injury, notify law enforcement within 24 hours of discovery.',
 review:'Licensed independent review would apply at the very large developer tier. Section 9 could constrain new state audit and reporting rules.',
 power:'Commerce could order a halt for imminent catastrophic risk. Section 4(j) provides up to $1M per reporting-section violation, with each continuing day counted separately.',
 pinpoint:'§§2, 4(h)–(j), 5, 8–9',dates:[['Jul 23, 2026','Introduced and referred to two House committees.',1],['Next amendment','Check exemptions to federal preemption in §9.'],['End of 119th Congress','Check passage or reintroduction under a new bill number.']],
 risk:'A federal rule may overlap with or displace state protections. Compare duties for the same developer before counting a net gain.',
},
{
 scope:'Above 10²⁶ training operations including material changes. Large developers also exceed $500M in prior-year group revenue.',
 clock:'72 hours after facts supporting reasonable belief. An imminent threat of death or serious injury triggers a 24-hour alert to an appropriate authority.',
 review:'Annual independent §10 compliance audit beginning January 1, 2028 or 90 days after first qualifying, whichever is later. Publish within 30 days of receipt, subject to redactions.',
 power:'The attorney general can seek up to $1M for an initial specified violation and $3M for each subsequent violation. Section 17 allows declared compliance through a designated federal route.',
 pinpoint:'§§5, 10, 15, 17, 18, 25, 99',dates:[['Jul 6, 2026','Signed as Public Act 104-0538.',2],['Jan 1, 2027','Incident reporting and large-developer registration begin.'],['Jan 1, 2028','Earliest annual independent audit requirement.',1],['Jan 1, 2029','First aggregate report to state leaders due.']],
 risk:'An audit can establish compliance with a disclosure duty while leaving a real-world hazard unresolved. Track fixes and repeat findings.',
}]
const fields=[['scope','Who is covered'],['clock','Reporting clock'],['review','Independent checks'],['power','Enforcement'],['observed','Observed evidence'],['measure','Impact test'],['risk','What could mislead'],['next','Next check']]
records.forEach((r,i)=>Object.assign(r,dossiers[i]))
function assessment(r){
 return '<section class="section"><div class="row"><h2>How it works</h2><button class="primary" id="compareThis">Compare with another policy</button></div><div class="terms">'+fields.slice(0,4).map(([key,label])=>'<div><b>'+label+'</b><span>'+r[key]+'</span></div>').join('')+'</div><div class="hint">'+src(r.sources[0])+' · '+r.pinpoint+'</div></section>'
}
function chronology(r){
 return '<div class="history">'+r.dates.map(([when,what,idx=0])=>'<div><a href="'+r.sources[idx].url+'" target="_blank" rel="noopener">'+when+'</a><span>'+what+'</span></div>').join('')+'</div>'
}
function makePair(){
 let a=records[+$('first').value],b=records[+$('second').value]
 let changed=goals.map((goal,i)=>({name:goal[0],i})).filter(({i})=>a.cover[i]!==b.cover[i])
 let html='<div class="contrast"><div><div class="overline">Goal coverage</div><h2>'+changed.length+' of 7 ratings differ</h2></div><p>'+(changed.length?changed.map(g=>g.name).join(' · '):'The same ratings can conceal differences in timing, thresholds and enforcement.')+'</p></div>'
 html+='<div class="panel grid duoTable"><table><thead><tr><th>Provision</th>'+[a,b].map(r=>'<th><button data-brief="'+r.i+'">'+r.id+'</button> '+stage(r)+'</th>').join('')+'</tr></thead><tbody>'
 html+=fields.map(([key,label])=>'<tr><th>'+label+'</th><td>'+a[key]+'</td><td>'+b[key]+'</td></tr>').join('')
 html+='<tr><th>Source text</th>'+[a,b].map(r=>'<td>'+src(r.sources[0])+'<br>'+r.pinpoint+'</td>').join('')+'</tr></tbody></table></div>'
 if(changed.length)html+='<h2 class="more">Why the ratings differ</h2>'+changed.map(({name,i})=>'<details class="explain"><summary>'+name+'</summary>'+[a,b].map(r=>'<p><b>'+r.id+' · '+status[r.cover[i]]+'</b> &nbsp; '+r.why[i]+'</p>').join('')+'</details>').join('')
 $('match').innerHTML=html
 $('savePair').onclick=()=>{
 let out=[['Policy',a.id,b.id],['Stage',a.stage,b.stage],['As of',a.asof,b.asof],...fields.map(([key,l])=>[l,a[key],b[key]]),...goals.map(([g],i)=>[g,...[a,b].map(r=>status[r.cover[i]]+' — '+r.why[i])]),['Text',a.sources[0].url,b.sources[0].url],['Supporting evidence',...[a,b].map(r=>r.sources.map(s=>s.url).join(' '))]]
 let file=document.createElement('a');file.href=URL.createObjectURL(new Blob([out.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));file.download='policy-comparison.csv';file.click();setTimeout(()=>URL.revokeObjectURL(file.href),1000)
 }
}
function setPair(i,j){
 $('first').value=i;$('second').value=j;makePair()
}
function setupPair(){
 for(let id of ['first','second']){
 let field=$(id);field.innerHTML=records.map(r=>'<option value="'+r.i+'">'+r.id+' · '+r.state+'</option>').join('')
 field.onchange=()=>{let other=$(id==='first'?'second':'first');if(other.value===field.value)other.value=field.value==='0'?2:0;makePair()}
 }
 $('swap').onclick=()=>setPair($('second').value,$('first').value)
 $('match').onclick=e=>{if(e.target.dataset.brief!==undefined){current=+e.target.dataset.brief;openBrief()}}
 setPair(0,2)
}
function scenario(){
 return '<section class="section calculator"><div class="overline">Illustrative scenario · No enacted limit</div><h2>Could R&amp;D compute still grow?</h2><p>Start with 100 compute units, 20 used for covered research. Change the hypothetical share cap and future budget to see the maximum permitted research use. The bill leaves the percentage blank.</p><label>Assumed cap <output id="capLabel"></output><input id="cap" aria-label="Assumed cap percentage" type="range" min="0" max="50" value="15" step="1"></label><label>Future total compute <output id="totalLabel"></output><input id="total" aria-label="Future total compute units" type="range" min="50" max="400" value="200" step="10"></label><div id="answer" aria-live="polite"></div><div class="hint">Maximum = total compute × assumed cap. This scenario holds the baseline share at 20% and omits exceptions, waiting periods and efficiency changes.</div></section>'
}
function calc(){
 let total=+$('total').value,cap=+$('cap').value,x=total*cap/100
 $('capLabel').textContent=cap+'%';$('totalLabel').textContent=total+' units'
 $('answer').innerHTML='<strong>'+x.toFixed(1)+' units</strong><span>'+(x===20?'Unchanged from baseline':Math.abs((x-20)*5).toFixed(1)+'% '+(x>20?'above':'below')+' baseline')+'</span>'
}
