'use strict';
const el=id=>document.getElementById(id);
const M=Model, fmt=n=>n.toLocaleString('en-US'), pct=x=>x==null?'—':(x*100).toFixed(1)+'%', pp=x=>x==null?'—':(x>0?'+':'')+(100*x).toFixed(1)+' pp';
const months='January February March April May June July August September October November December'.split(' ');
const tabs=['Overview','Retention','Chapters','Experiment','Field Atlas'];
const quarters=['Jan – Mar','Apr – Jun','Jul – Sep','Oct – Dec'];
const icons={
  Overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  Retention:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>',
  Chapters:'<path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h7v18M14 9h5v12M8 7h2M8 11h2M8 15h2"/>',
  Experiment:'<path d="M9 3h6M10 3v7L4 19q-.8 2 2 2h12q2.8 0 2-2l-6-9V3M8 14h8"/>',
  circle:'<circle cx="12" cy="12" r="9.6"/><path d="M9.4 9a2.6 2.6 0 1 1 4.1 2.2c-1 .7-1.5 1-1.5 2.2M12 17h.01"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.4"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',
  export:'<path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M12 3v12M7 10l5 5 5-5"/>',
  people:'<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1.5c0-3 3-4.5 7-4.5s7 1.5 7 4.5V20M16 5a3.4 3.4 0 0 1 0 6M18 14.5q4 1 4 5"/>',
  ticket:'<path d="M3 5h18v5a2 2 0 1 0 0 4v5H3v-5a2 2 0 1 0 0-4zM15 5v2m0 4v2m0 4v2"/>',
  medal:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7"/>',
  focus:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r=".9"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  sort:'<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
  home:'<path d="m2 10 10-7 10 7M5 9v11h14V9M10 19v-6h4v6"/>'
};
const svg=(name,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
const logo='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="5"/><path d="M20 1v14m0 10v14M1 20h14m10 0h14M6.5 6.5l10 10m7 7 10 10M6.5 33.5l10-10m7-7 10-10"/></svg>';
const button=(title,go,cls='link',icon='')=>'<button class="'+cls+'" data-go="'+go+'">'+(icon?svg(icon):'')+title+'</button>';
let state={page:typeof location!=='undefined'&&location.hash==='#field-atlas'?4:0,chapter:-1,q:-1,step:3,search:'',sort:0,desc:false};
const byChapter=(p,c)=>p.filter(v=>v.c===c);
function getList(){return M.selected(state.chapter,state.q)}
function scope(){return (state.chapter<0?'All chapters':M.chapters[state.chapter])+' · '+(state.q<0?'Jan – Dec':quarters[state.q])+' 2025 signups'}
function control(id,label,icon,all,options,current){
  return '<label class="control">'+svg(icon)+'<select aria-label="'+label+'" id="'+id+'">'+[all,...options].map((o,i)=>'<option value="'+(i-1)+'" '+(current===i-1?'selected':'')+'>'+o+'</option>').join('')+'</select>'+svg('down',16)+'</label>'
}
function render(){
  const s=state, people=getList(),f=M.funnel(people);
  el('top').innerHTML='<button class="brand" data-go="tab0">'+logo+'Chapter Analytics</button><nav aria-label="Analytics">'+tabs.map((label,i)=>'<button class="tab" '+(i===s.page?'aria-current="page"':'')+' data-go="tab'+i+'">'+label+'</button>').join('')+'</nav><div class="right"><button class="tag sample" data-go="guide">'+svg('Experiment',15)+'Synthetic data</button><button class="help" data-go="guide" aria-label="How to use Chapter Analytics">'+svg('circle',21)+'</button></div>';
  el('atlas').hidden=s.page!==4;
  el('foot').hidden=el('main').hidden=s.page===4;
  if(s.page===4){
    el('top').innerHTML=el('top').innerHTML.replace('Synthetic data','Public data').replace('data-go="guide"','data-go="sources"')
    document.title='Field Atlas · Chapter Analytics';
    if(typeof window!=='undefined')window.refreshAtlas?.()
    return
  }
  const title=['Volunteer overview','Volunteer retention','Chapter comparison','First-event experiment'][s.page];
  const desc=['Track the journey from signup to chapter leadership.','See who stays involved after signing up.','Compare participation and leadership across 30 chapters.','Did a personal invitation help trainees attend sooner?'][s.page];
  el('main').innerHTML='<div class="head mast"><div><h1>'+title+'</h1><p class="sub">'+desc+'</p></div><div class="controls">'+(s.page===2?'':control('chapter','Chapter','Chapters','All chapters',M.chapters,s.chapter))+control('quarter','Signup period','calendar','Full year 2025',quarters.map((q,i)=>'Q'+(i+1)+' 2025'),s.q)+'<button class="btn" data-go="download" title="Download filtered aggregate CSV" aria-label="Export CSV">'+svg('export')+'<span class="download-label">Export</span></button></div></div>'+
    [overview,retention,chapters,experiment][s.page](people,f);
  document.title=title+' · Chapter Analytics';
}
function spark(series,color,i){
  const max=Math.max(1,...series),min=Math.min(...series)*.89;
  const pts=series.map((n,j)=>[+(j*112/(series.length-1)).toFixed(2),+(34-29*(n-min)/(max-min)).toFixed(2)]);
  let path='M'+pts[0].join(' ');
  pts.slice(1).forEach(([x,y],j)=>{let [px,py]=pts[j],gap=(x-px)*.44;path+=' C'+(px+gap)+' '+py+' '+(x-gap)+' '+y+' '+x+' '+y});
  return '<svg class="spark" viewBox="0 0 116 45" aria-hidden="true"><defs><linearGradient id="s'+i+'" x1="0" x2="0" y1="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".24"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></linearGradient></defs><g transform="translate(2,1)"><path d="'+path+' L112 44 H0Z" fill="url(#s'+i+')"/><path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round"/></g></svg>';
}
function meters(list,f){
  return '<div class="grid meters">'+[[0,'Volunteers','people','#c8102e','#fae8e8','Total signups'],[3,'First-time attendees','ticket','#178c7a','#e1f6f0',pct(M.div(f[3].n,list.length))+' of signups'],[4,'Repeat volunteers','Retention','#52443d','#f4eee6',pct(f[4].rate)+' of attendees'],[6,'Team leads','medal','#cd751d','#fff1df',pct(f[6].rate)+' of hosts']].map(([k,title,icon,col,bg,sub])=>{
    const a=Array(12).fill(0);for(const p of list)if(p.days[k]!=null)a[M.month(p.days[k])]++;
    return '<button class="metric box" data-go="metric'+k+'" title="Inspect monthly counts for '+title.toLowerCase()+'"><div class="label"><span class="iconbox" style="color:'+col+';background:'+bg+'">'+svg(icon,19)+'</span>'+title+'</div><div class="bottom"><span class="value">'+fmt(f[k].n)+'</span>'+spark(a,col,k)+'</div><div class="mini">'+sub+'</div></button>';
  }).join('')+'</div>'
}
const track=(v,col='',size='')=>'<span class="track" style="'+size+'"><span class="fill" style="width:'+((v||0)*100)+'%;'+(col?'background:'+col:'')+'"></span></span>';
function overview(list,f){
  const high=f.slice(1).reduce((a,b)=>b.lost>a.lost?b:a),idx=f.indexOf(high);
  return meters(list,f)+'<div class="grid maincols"><section class="box funnel"><div class="head"><h2>Participation funnel</h2>'+button('Definitions','definitions')+'</div><p class="sub">Select a stage to inspect its conversion rate.</p><div class="frow flabels"><span>Milestone</span><span></span><span>People</span><span>Conversion</span></div>'+
    f.map((r,k)=>'<button class="frow" data-go="stage'+k+'" aria-pressed="'+(k===state.step)+'"><span>'+r.name+'</span>'+track(M.div(r.n,list.length))+'<b>'+fmt(r.n)+'</b><span>'+(k?pct(r.rate):'—')+'</span></button>').join('')+
    '<p class="mini fnote">Conversion measures the share reaching each milestone from the prior stage by Dec 31, 2025. Late signups had less time to progress.</p></section>'+
    '<section class="box panel detail" id="detail" aria-live="polite">'+detail(f,list,idx)+'</section></div>'+eventPanel(list,f);
}
function detail(f,list,idx){
  const i=state.step,row=f[i],ex=M.experiment(list),delta=ex.delta;
  const titles=['Signups','Signup to onboarding','Onboarding to training','Training to first event','First to second event','Return to hosting','Hosting to leadership'];
  const below=['', 'have yet to attend orientation.', 'have yet to finish training.', 'have yet to attend their first event.', 'have yet to attend a second event.', 'have yet to host an event.', 'have yet to become a team lead.'];
  const context=['This is the starting population for the selected chapters and signup period.','Orientation is the first recorded activity after signup.','Completing training places a volunteer into the simulated invitation study.','','A second event signals continued involvement. Check retention by signup month to compare volunteers with similar follow-up time.','Each event has a single host. Limited hosting opportunities can constrain this step.','The study records a leadership appointment separately from hosting.'];
  const blurb=i?'<strong>'+fmt(row.n)+' of '+fmt(row.prev)+'</strong> reached this stage. '+(row.lost?'<strong>'+fmt(row.lost)+'</strong> '+(row.lost===1?'person has':"people have")+' yet to '+below[i].split("have yet to ")[1]:''):'See which months brought in the most volunteers.';
  const valid=ex.ci!==null;
  return '<div class="head"><div class="eyebrow">'+svg('focus',17)+'Stage detail</div>'+(i===idx&&row.lost?'<span class="tag warm">Largest loss</span>':'')+'</div><h2>'+titles[i]+'</h2><div class="number">'+(i?pct(row.rate):fmt(row.n))+'</div><p class="info">'+blurb+'</p>'+
    '<div class="outcomes">'+(i===3?
     '<div class="head"><h3>Personal invitations</h3>'+svg('Experiment',19)+'</div><p>Simulated first-event attendance within 30 days of training</p>'+
     ex.arms.map((arm,j)=>'<div class="head"><span>'+(j?'Personal invite':'Standard email')+'</span><b>'+pct(arm.rate)+'</b></div>'+track(arm.rate,j?'#c8102e':'#938b83','height:9px;margin-top:-5px')).join('')+
     '<p class="mini">'+(valid?'<b class="'+(delta>0?'note':'')+'">'+pp(delta)+'</b> difference · '+fmt(ex.n)+' trainees':'Insufficient data for comparison')+'</p>'+button('View experiment','tab3','btnPrimary'):
     '<p>'+context[i]+'</p>'+button('View monthly counts','metric'+i,'btnPrimary')+button(i===4?'Explore retention':'Inspect first-event attendance',i===4?'tab1':'stage3'))+'</div>';
}
function eventPanel(list,f){
  const es=M.eventStats(list),leadDays=list.filter(p=>p.days.length>6).map(p=>p.days[6]-p.days[0]).sort((a,b)=>a-b),n=leadDays.length;
  const median=n?(leadDays[Math.floor((n-1)/2)]+leadDays[Math.floor(n/2)])/2:null;
  const labels=['Volunteer-led','Staff-assisted','Staff-led'],colors=['#b9102e','#db9384','#dedad3'],values=[es.independent,es.assisted,es.staffed];
  return '<section class="panel box spaced"><div class="head"><h2>Chapter leadership</h2>'+button('Compare chapters','tab2')+'</div><div class="grid duo spaced"><div><h3>'+pct(es.rate)+' of events ran without staff</h3><p class="sub">'+fmt(es.n)+' unique events attended by this group</p><div class="segment caption">'+values.map((v,i)=>'<div style="width:'+100*(M.div(v,es.n)||0)+'%;background:'+colors[i]+'"></div>').join('')+'</div><div class="split caption mini">'+values.map((v,i)=>'<span><i class="key" style="background:'+colors[i]+'"></i>'+labels[i]+' ('+v+')</span>').join('')+'</div></div><div class="inset rows"><h3>Path to leadership</h3><div class="head"><span>Volunteers who hosted</span><b>'+f[5].n+'</b></div><div class="head"><span>Median signup to team lead</span><b>'+(median==null?'—':median+' days')+'</b></div><div class="head"><span>Signups becoming a lead</span><b>'+pct(M.div(f[6].n,list.length))+'</b></div></div></div></section>';
}
const periods=[30,60,90],windowName=d=>'Days '+d+'–'+(d+29);
const miniCards=items=>'<div class="bignums">'+items.map(([label,value,extra])=>'<article class="box"><h3 class="label">'+label+'</h3><span class="value">'+value+'</span><div class="mini">'+extra+'</div></article>').join('')+'</div>';
const cells=list=>periods.map(d=>M.retained(list,d));
const cohortRows=list=>M.cohorts(list).map((l,i)=>[months[i],l.length,...cells(l)]).filter(r=>r[1]);
const fraction=r=>r.total?fmt(r.count)+' of '+fmt(r.total):'No full window';
function retention(list){
  const summary=cells(list);
  return miniCards(summary.map((r,i)=>[windowName(periods[i]),pct(r.rate),fraction(r)+(r.total?' active':'')]))+
    '<section class="box panel spaced"><div class="head"><h2>Activity by signup month</h2>'+button('How to read this','guide')+'</div><p class="sub">Each cell shows volunteers active in a 30-day window divided by those with complete follow-up. Darker cells indicate higher rates.</p>'+
    '<div class="scroll"><table><thead><tr><th scope="col">Joined in 2025</th><th scope="col">Signups</th>'+periods.map(d=>'<th scope="col" style="text-align:center">'+windowName(d)+'</th>').join('')+'</tr></thead><tbody>'+
    cohortRows(list).map(([name,n,...rr])=>'<tr><td>'+name+'</td><td>'+n+'</td>'+rr.map(r=>'<td class="heat" '+(r.total?'style="background:rgba(174,9,36,'+Math.min(.95,.05+r.rate*1.6)+');color:'+(r.rate>.39?'white':'#401216')+'"':'')+'><b>'+pct(r.rate)+'</b><span class="mini">'+fraction(r)+'</span></td>').join('')+'</tr>').join('')+
    '</tbody></table></div><p class="mini caption">Signup is day 0. Activity includes orientation, training, attending or hosting an event, or starting as a lead. Late signups only enter cells after the full window has passed by Dec 31. A volunteer can return after missing an earlier window.</p></section>';
}
const columns=['Chapter','Signups','First event','Repeat','Days 30–59','Team leads','Without staff'];
function chapterRows(list){
  const s=state, k=s.sort;
  return M.chapters.map((name,i)=>{
    const l=byChapter(list,i),f=M.funnel(l),e=M.eventStats(l),r=M.retained(l,30);
    return {i,v:[name,l.length,f[3].rate,f[4].rate,r.rate,f[6].n,e.rate],sub:['','',f[3].n+' / '+f[2].n,f[4].n+' / '+f[3].n,r.count+' / '+r.total,'',e.independent+' / '+e.n]};
  }).filter(row=>row.v[0].toLowerCase().includes(s.search.trim().toLowerCase())).sort((a,b)=>{
    const x=a.v[k],y=b.v[k];if(x===null||y===null)return (x===null)-(y===null);
    return (k===0?x.localeCompare(y):x-y)*(s.desc?-1:1)||a.i-b.i;
  });
}
const chapterFmt=(v,k)=>[2,3,4,6].includes(k)?pct(v):v;
function chapterBody(list){
  return chapterRows(list).map(({i,v,sub})=>'<tr>'+v.map((n,k)=>'<td>'+(k?chapterFmt(n,k):button(n,'choose'+i))+(sub[k]?'<span class="mini">'+sub[k]+'</span>':'')+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="7">No chapters found. Try a different city.</td></tr>';
}
function chapters(list){
  return '<section class="box panel"><div class="head"><h2>Chapter outcomes</h2><input type="search" id="chapterSearch" placeholder="Find a chapter" aria-label="Find a chapter"></div><p class="sub">Select a city for its funnel. Select a column to sort.</p><p class="mini caption">First event is a share of trainees. Repeat is a share of first-time attendees. Days 30–59 measures activity among signups with enough follow-up. Without staff counts distinct events run by volunteers among events this group attended.</p><div class="scroll"><table><thead><tr>'+
    columns.map((col,i)=>'<th scope="col" '+(state.sort===i?'aria-sort="'+(state.desc?'descending':'ascending')+'"':'')+'>'+button(col+svg(i!==state.sort?'sort':state.desc?'down':'up',15),'sort'+i,'sort'+(state.sort===i?' here':''))+'</th>').join('')+'</tr></thead><tbody id="chapterBody">'+chapterBody(list)+'</tbody></table></div><p class="mini caption">Differences can reflect local schedules, chapter size or time since signup. A dash means there is no eligible denominator.</p></section>';
}
const armNames=['Standard email','Personal invitation'];
function experiment(list){
  const e=M.experiment(list),ci=e.ci, diff=ci?pp(ci[0])+' to '+pp(ci[1]):'Insufficient data';
  const outcome=ci?(ci[0]>0?'Higher attendance with personal invitations':ci[1]<0?'Lower attendance with personal invitations':'The difference is uncertain'):'Too few trainees for comparison';
  return miniCards([['Attendance difference',pp(e.delta),'Personal invitation minus standard email'],['95% confidence interval',diff,'pp means percentage points'],['Eligible trainees',fmt(e.n),fmt(e.pending)+' awaiting a full 30 days']])+
    '<section class="box panel spaced"><div class="head"><h2>First event within 30 days of training</h2>'+button('Back to funnel','tab0')+'</div><p class="sub">Simulated randomized trial · '+scope()+'</p><div class="grid duo spaced"><div class="rows">'+e.arms.map((r,i)=>'<div class="barline"><div class="head"><h3>'+armNames[i]+'</h3><b>'+pct(r.rate)+'</b></div>'+track(r.rate,i?'#c8102e':'#938b83')+'<p class="mini" style="margin-top:7px">'+fmt(r.yes)+' of '+fmt(r.n)+' attended'+(r.n?' · 95% interval '+pct(r.ci[0])+' to '+pct(r.ci[1]):'')+'</p></div>').join('')+'</div><div class="inset"><h3>'+outcome+'</h3><p>'+(ci?(ci[0]<=0&&ci[1]>=0?'The interval includes zero. This sample is compatible with no effect.':'The interval excludes zero for this simulated sample. '):'Both groups need trainees with 30 days of follow-up. ')+'The simulator gives personal invitations a built-in advantage. Real effects would need a field test.</p></div></div></section>'+
    '<section class="box panel spaced"><h2>How to test this in practice</h2><div class="grid duo spaced"><div><h3>Design</h3><p class="sub">At training completion, randomly assign each volunteer with equal probability to a standard email or a personal invitation from a chapter host. Count attendance on days 1–30 by assigned group, including anyone who never replied. A trainee with no event available in that window still counts.</p></div><div><h3>Decision</h3><p class="sub">Choose a minimum worthwhile increase before starting. Track organizer minutes per extra attendee and confirm that local events have room. Use the full trial for a decision. Chapter and quarter filters are exploratory.</p></div></div><p class="mini caption">Wilson intervals for each rate and a Newcombe interval for the difference assume independent outcomes. A live trial should account for shared chapter conditions. The funnel includes all available follow-up, so its percentages differ.</p></section>';
}
const dialog=el('dialog');
function show(title,body){
  dialog.innerHTML='<div class="head"><h2 id="dialogtitle">'+title+'</h2><button class="smallbtn" data-go="close" aria-label="Close">'+svg('close')+'</button></div><div class="dialogtext">'+body+'</div>';
  dialog.showModal();dialog.scrollTop=0;
}
function showMetric(i){
  const counts=Array(12).fill(0);
  for(const p of getList())if(p.days.length>i)counts[M.month(p.days[i])]++;
  const peak=Math.max(...counts,1);
  show(M.names[i],'<p>'+M.definitions[i]+'</p><div><h3>'+fmt(counts.reduce((a,b)=>a+b,0))+' people</h3><p class="mini">'+scope()+'. Counts follow the month each person reached the milestone.</p></div><div class="monthly">'+months.map((name,j)=>'<div><span>'+name+'</span>'+track(counts[j]/peak)+'<b>'+counts[j]+'</b></div>').join('')+'</div>');
}
function guide(){
  show('How to use Chapter Analytics',[
    ['Field Atlas','The map compares public event locations with the Humans in Control directory. Its 2026 locations are separate from the fictional chapters in the other tabs.'],
    ['A fictional volunteer network','Seed '+M.seed+' generates 5,000 fictional signups across 30 example chapters and 300 scheduled events in 2025. The first four tabs use this simulation. No organizational records, contacts or external services are used.'],
    ['Start with the funnel','Select “Attended first event” to see who progressed after training. Open the experiment to compare two invitation methods over the same 30-day period. Select a summary card for monthly counts.'],
    ['Filters follow people','Choose a chapter and signup quarter. All later milestones up to Dec 31 stay visible. The Chapters tab compares all cities and keeps the selected quarter. Export saves the current view as aggregate CSV.'],
    ['Retention','Each window includes only people with enough time since signup to see the whole window. A dash indicates a missing denominator. The counts beneath each rate show who was active and how many were eligible.'],
    ['Leadership','A volunteer-led event has a volunteer host and no staff support. Staff-assisted events have both. Staff-led events have no volunteer host. Unique events count once if anyone in the current selection attended, even if the host joined earlier.'],
    ['Simulation limits','Chapters vary in event dates, training and return rates. A longer wait lowers the modeled chance of attending. Personal invitations add 15.5 percentage points to the simulated chance of joining the next event, which can be more than 30 days away. These assumptions are illustrative.']
  ].map(([h,p])=>'<div><h3>'+h+'</h3><p>'+p+'</p></div>').join(''));
}
function exportRows(list){
  if(state.page===0){
    const e=M.eventStats(list);
    return [['Stage','People','Prior stage','Conversion','Yet to progress'],...M.funnel(list).map((r,i)=>[r.name,r.n,i?r.prev:'',i?pct(r.rate):'',i?r.lost:'']),['Events attended by this group',e.n],['Volunteer-led',e.independent],['Staff-assisted',e.assisted],['Staff-led',e.staffed]];
  }
  if(state.page===1)return [['Signup month','Signups','Days after signup','Active','Eligible','Rate'],...cohortRows(list).flatMap(([m,n,...rr])=>rr.map((r,i)=>[m,n,windowName(periods[i]),r.count,r.total,pct(r.rate)]))];
  if(state.page===2)return [[...columns,'First n / eligible','Repeat n / eligible','Active n / eligible','Independent n / events'],...chapterRows(list).map(({v,sub})=>[...v.map(chapterFmt),...sub.filter(Boolean)])];
  const e=M.experiment(list);
  return [['Arm','Attended in 30 days','Eligible','Rate','Lower 95%','Upper 95%'],...e.arms.map((a,i)=>[armNames[i],a.yes,a.n,pct(a.rate),...(a.n?a.ci.map(pct):['',''])]),['Difference in percentage points','','',pp(e.delta),...(e.ci?e.ci.map(pp):['',''])],['Still in follow-up',e.pending]];
}
function download(){
  const rows=exportRows(getList());
  const csv=rows.map(row=>['Simulated',scope(),...row].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  link.download='chapter-analytics-simulated-'+tabs[state.page].toLowerCase()+'.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
}
function redraw(){render();if(state.page===2)el('chapterSearch').value=state.search}
document.addEventListener('click',e=>{
  const go=e.target.closest('[data-go]')?.dataset.go;if(!go)return;
  const i=Number(go.match(/\d+/)?.[0]);
  if(go==='close')return dialog.close();
  if(go==='sources')return el('atlas').shadowRoot.getElementById('sources').showModal();
  if(go==='guide')return guide();
  if(go==='download')return download();
  if(go==='definitions')return show('Milestone definitions',M.names.map((n,j)=>'<div><h3>'+n+'</h3><p>'+M.definitions[j]+'</p></div>').join('')+'<p>Each bar shows the share of all signups. Conversion uses the preceding row as the denominator. Largest loss marks the largest absolute decrease in people.</p>');
  if(go.startsWith('metric'))return showMetric(i);
  if(go.startsWith('stage')){
    state.step=i;redraw();document.querySelector('[data-go="stage'+i+'"]').focus({preventScroll:true});
    if(window.innerWidth<=930)el('detail').scrollIntoView({block:'nearest'});return;
  }
  if(go.startsWith('sort')){
    state.desc=state.sort===i?!state.desc:i>0;state.sort=i;redraw();
    document.querySelector('[data-go="sort'+i+'"]').focus({preventScroll:true});return;
  }
  if(go.startsWith('choose')){state.page=0;state.chapter=i}
  if(go.startsWith('tab')){state.page=i;if(i===2)state.chapter=-1}
  history.replaceState(null,'',location.pathname+location.search+(state.page===4?'#field-atlas':''));
  state.search='';state.step=3;redraw();window.scrollTo(0,0);
});
document.addEventListener('change',e=>{
  if(!['chapter','quarter'].includes(e.target.id))return;
  const id=e.target.id;state[id==='chapter'?'chapter':'q']=Number(e.target.value);redraw();el(id).focus({preventScroll:true});
});
document.addEventListener('input',e=>{
  if(e.target.id==='chapterSearch'){state.search=e.target.value;el('chapterBody').innerHTML=chapterBody(getList())}
});
redraw();
