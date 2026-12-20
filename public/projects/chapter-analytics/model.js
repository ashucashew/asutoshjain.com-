/* Chapter Analytics simulation. All people, opportunities and decisions are fictional. */
const Model = (() => {
  const day = 86400000, epoch = Date.UTC(2025,0,1), end = 364;
  const date = d => new Date(epoch+d*day);
  const month = d => date(d).getUTCMonth();
  const chapters = ['Albany','Atlanta','Austin','Baltimore','Boston','Brooklyn','Buffalo','Chicago','Cincinnati','Cleveland','Denver','Detroit','Durham','Hartford','Houston','Iowa City','Las Vegas','Madison','Manchester','Miami','Minneapolis','Oakland','Philadelphia','Pittsburgh','Portland','Reno','Sacramento','San Diego','Seattle','St. Louis'];
  const names=['Signed up','Onboarded','Completed training','Attended first event','Returned for an event','Hosted an event','Became a team lead'];
  const definitions=['Joined a chapter during the selected signup period.','Attended a first orientation session.','Completed the organizer training session.','Participated in at least one chapter event after training.','Participated in events on two different dates.','Hosted a chapter event after participating at least twice.','Began leading a team after hosting a chapter event.'];
  const seed=671203;
  function simulate(s=seed){
    function rand(){s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}
    function int(n){return Math.floor(rand()*n)}
    const people=[],events=[], sites=chapters.map((name,c)=>{
      // Distinct schedules create varying access to local events.
      const dates=Array.from({length:10},(_,j)=>Math.min(364,18+37*j+int(12)));
      const local=dates.map((d,j)=>({id:c*10+j,c,d,host:null,staff:true,attendance:0}));
      events.push(...local);
      return {events:local,training:.74+rand()*.19,base:.32+rand()*.25,returnRate:.56+rand()*.32}
    });
    for (let i=0;i<5000;i++){
      const c=int(30),site=sites[c],join=int(365);
      const p={id:i,c,days:[join],events:[],arm:null,active:[]};
      people.push(p);
      const intro=join+1+int(9);
      if(intro>end||rand()>.827) continue;
      p.days.push(intro);p.active.push(intro);
      const trained=intro+1+int(8);
      if(trained>end||rand()>site.training)continue;
      p.days.push(trained); p.active.push(trained);
      p.arm=rand()<.5?1:0;
      // Random assignment at training. Late entrants without an observable outcome
      // window are retained for funnel counts and excluded from the trial analysis.
      const future=site.events.filter(e=>e.d>trained);
      if(!future.length)continue;
      const wait=future[0].d-trained;
      const firstChance=site.base+.155*p.arm-(wait>21?.21:0);
      const start=rand()<firstChance?0:(rand()<.12?1:-1);
      if(start<0||start>=future.length)continue;
      for(let j=start;j<future.length;j++){
        if(j>start&&rand()>site.returnRate)break;
        const e=future[j];
        e.attendance++;p.events.push(e.id);p.active.push(e.d);
        if(p.events.length<=2)p.days.push(e.d);
      }
    }
    for(const e of events){
      if(rand()<.18)continue;
      const potential=people.filter(p=>p.c===e.c&&p.events.includes(e.id)&&p.days[4]<e.d&&p.days.length===5);
      if(!potential.length)continue;
      const p=potential[int(potential.length)];
      e.host=p.id;e.staff=rand()<.29;p.days.push(e.d);
      const lead=e.d+3+int(12);
      if(rand()<.56&&lead<=end){p.days.push(lead);p.active.push(lead)}
    }
    return {people,events};
  }
  const data=simulate();
  function selected(c=-1,q=-1){return data.people.filter(p=>(c<0||p.c===c)&&(q<0||Math.floor(month(p.days[0])/3)===q))}
  const div=(a,b)=>b?a/b:null;
  function funnel(list){return names.map((name,i)=>{const n=list.filter(p=>p.days.length>i).length;
    const prev=i?list.filter(p=>p.days.length>=i).length:n;return {name,n,prev,lost:prev-n,rate:div(n,prev)}})}
  function retained(list,d){
    const obs=list.filter(p=>p.days[0]+d+29<=end);
    const count=obs.filter(p=>p.active.some(v=>v>=p.days[0]+d&&v<p.days[0]+d+30)).length;
    return {total:obs.length,count,rate:div(count,obs.length)};
  }
  function wilson(k,n){
    if(!n)return [0,1];const z=1.95996398454,a=z*z/n,p=k/n,mid=(p+a/2)/(1+a),w=Math.sqrt(a*(p*(1-p)+a/4))/(1+a);
    return [Math.max(0,mid-w),Math.min(1,mid+w)];
  }
  function experiment(list){
    const enrolled=list.filter(p=>p.arm!==null);
    const mature=enrolled.filter(p=>p.days[2]+30<=end);
    const arms=[0,1].map(arm=>{
      const pool=mature.filter(p=>p.arm===arm);
      const n=pool.length,yes=pool.filter(p=>p.days[3]<=p.days[2]+30).length;
      return {n,yes,rate:div(yes,n),ci:wilson(yes,n)};
    });
    const [a,b]=arms,delta=a.n&&b.n?b.rate-a.rate:null;
    const ci=delta===null?null:[delta-Math.hypot(b.rate-b.ci[0],a.ci[1]-a.rate),delta+Math.hypot(b.ci[1]-b.rate,a.rate-a.ci[0])];
    return {arms,delta,ci,n:mature.length,pending:enrolled.length-mature.length};
  }
  function eventStats(list){
    const seen=new Set(list.flatMap(p=>p.events));
    const events=data.events.filter(e=>seen.has(e.id));
    const independent=events.filter(e=>!e.staff).length;
    const staffed=events.filter(e=>e.staff&&e.host===null).length;
    return {n:events.length,independent,staffed,assisted:events.length-independent-staffed,rate:div(independent,events.length)};
  }
  const cohorts=list=>Array.from({length:12},(_,i)=>list.filter(p=>month(p.days[0])===i));
  return {simulate,selected,funnel,retained,experiment,eventStats,cohorts,wilson,date,month,end,chapters,names,definitions,data,div,seed};
})();
if(typeof module!=='undefined')module.exports=Model;
