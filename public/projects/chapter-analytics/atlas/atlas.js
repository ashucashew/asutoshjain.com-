(()=>{
const root=document.getElementById('atlas').attachShadow({mode:'open'})
root.append(document.getElementById('atlas-body').content.cloneNode(true))
const $=id=>root.getElementById(id)
let selected=towns.find(t=>t.name==='Chicago'),sim=null,radius=50,used=[],list=[],view=[0,5,875,560],drag=null
const groupUrl=g=>'https://humansincontrol.org/groups/'+g.slug
const link=(url,label)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>'
const stateLink=t=>states[t.st]?link('https://humansincontrol.org/state/'+states[t.st]+'/','State program'):''
const title=t=>t.name+', '+t.st
const eventLink=link('https://realitycheckhq.org/','Host map')
const nearest=(t,gs)=>gs.map(g=>({g,d:miles(t,g)})).sort((a,b)=>a.d-b.d)[0]
const dist=d=>d<.5?'Same center':(d<100?d.toFixed(1):Math.round(d))+' mi'
const conclusion=t=>t.online?'Online host':t.d<=radius?'Within radius':'Outside radius'
const loc=t=>t.slug&&!t.online?'g'+t.i:'t'+t.i
const packed=k=>k[0]=='g'?groups[+k.slice(1)]:towns[+k.slice(1)]
$('land').innerHTML=land.map(p=>'<path d="'+p+'"/>').join('')
function calculate(){
 radius=+$('radius').value
 used=groups.filter(g=>g.lat&&($('proxy').checked||!g.anchor))
 let candidates=sim?[...used,{...sim,slug:'draft',name:sim.name+' (trial)'}]:used
 for(let t of towns){t.before=nearest(t,used).d;Object.assign(t,nearest(t,candidates))}
 let physical=towns.filter(t=>!t.online),n=physical.filter(t=>t.d<=radius).length,added=physical.filter(t=>t.before>radius&&t.d<=radius)
 $('kpis').innerHTML=[[physical.length,'In-person host locations'],[used.length+' / '+groups.length,'Listed groups mapped'],[n,'Within '+radius+' miles','near'],[physical.length-n,'Outside radius','far']].map(([n,l,c])=>'<div class="stat '+c+'"><strong>'+n+'</strong>'+l+'</div>').join('')
 $('scenario').hidden=!sim
 if(sim){$('scenario').innerHTML='<b>Trial group in '+title(sim)+'</b> · '+added.length+' additional host locations within '+radius+' miles'+(added.length?' — '+added.map(t=>t.name).join(', '):'')+'. <button id="clear">Clear scenario</button>';$('clear').onclick=()=>{sim=null;render()}}
}
function draw(){
 const scale=view[2]/875, size=Math.max(1,875/($('map').clientWidth||875))*scale
 const marker=(t,group=false)=>{
 let [x,y]=project(t),r=(group?6:7.5)*size,c=group?'#141210':t.d<=radius?'#00745f':'#c8102e'
 let shape=group?'<rect width="'+(r*1.55)+'" height="'+(r*1.55)+'" x="'+(-r*.775)+'" y="'+(-r*.775)+'" rx="'+(1.6*size)+'"/>':'<circle r="'+r+'"/>'
 return '<g transform="translate('+x+','+y+')" data-key="'+loc(t)+'" fill="'+c+'" stroke="white" stroke-width="'+(1.6*size)+'" role="button" aria-label="'+title(t)+' '+(group?'group':'host')+'">'+shape+'</g>'
 }
 let t=selected,[x,y]=project(t),s=''
 if(!t.online&&t.lat&&(used.includes(t)||towns.includes(t))){
 if(towns.includes(t)){
 let [a,b]=project(t.g)
 if(t.st!='AK')s+='<path d="M'+x+','+y+' L'+a+','+b+'" fill="none" stroke="#3b302b" stroke-width="'+(1.7*size)+'" stroke-dasharray="5 4" pointer-events="none"/>'
 }
 s+='<circle cx="'+x+'" cy="'+y+'" r="'+(15*size)+'" fill="#f4ca5355" stroke="#162e41" stroke-width="'+(2*size)+'" pointer-events="none"/>'
 }
 s+=towns.filter(t=>!t.online).map(t=>marker(t)).join('')+used.map(t=>marker(t,true)).join('')
 if(sim){let [a,b]=project(sim);s+='<circle cx="'+a+'" cy="'+b+'" r="'+(11*size)+'" fill="none" stroke="#b77100" stroke-width="'+(4*size)+'" pointer-events="none"/>'}
 $('map').setAttribute('viewBox',view.join(' '));$('map').classList.toggle('zoom',scale<1);$('layers').innerHTML=s
}
function detail(){
 let t=selected,html=''
 if(groups.includes(t)){
 let hosts=towns.filter(h=>!h.online&&used.includes(t)&&miles(t,h)<=radius)
 html='<div class="eyebrow">Listed local group</div><h2>'+title(t)+'</h2><p>'+(used.includes(t)?hosts.length+' host locations within '+radius+' miles. '+hosts.map(h=>h.name).join(', '):'Excluded from distance calculations.')+'</p>'+(t.anchor?'<p>'+(t.lat?'Regional estimate using '+t.anchor+' as the center.':'No city specified in the directory. Confirm meeting location with the group.')+'</p>':'')+link(groupUrl(t),'Group listing')+stateLink(t)
 }else if(t.online){html='<div class="eyebrow">Online event</div><h2>'+title(t)+'</h2><p>This is where the online host was based. The audience could be anywhere, so this location is excluded from the map and calculations.</p>'+eventLink}
 else {
 let g=t.g, outside=t.d>radius,adj=towns.filter(h=>!h.online&&miles(t,h)<=radius&&h.before>radius)
 html='<div class="flex"><b class="eyebrow '+(outside?'far':'near')+'">'+conclusion(t)+'</b><button id="nextgap">Next gap</button></div><h2>'+title(t)+'</h2><small>AI Reality Check · In person</small><div class="group"><small>Nearest mapped group</small><b>'+title(g)+'</b><small>'+dist(t.d)+' · '+(g.anchor?'proxy at '+g.anchor:'straight line')+'</small>'+(g.slug!='draft'?link(groupUrl(g),'Group listing'):'Trial location')+'</div>'+ (outside?'<p>Check for a closer meeting or an online option before assuming there is no local support.</p>':'<p>Confirm meeting availability and travel time before referring attendees.</p>')+(t.st=='OR'?'<small>Oregon has a statewide listing without a city.</small>'+link(groupUrl(groups.find(g=>g.st=='OR')),'Oregon group'):'')+eventLink+stateLink(t)+'<button class="primary" id="test">'+(sim===t?'Remove trial group':'Test a group here')+'</button><small>'+(sim===t?'Model only · '+adj.length+' additional locations in range.':'A group here would bring '+adj.length+' more host locations into range versus the baseline.')+'</small>'
 }
 $('detail').innerHTML=html
 if($('test'))$('test').onclick=()=>{sim=sim===t?null:t;render()}
 if($('nextgap'))$('nextgap').onclick=()=>{let gs=towns.filter(g=>!g.online&&g.d>radius);choose(gs.find(g=>g.i>t.i)||gs[0]||t)}
}
function table(){
 let f=$('filter').value,q=$('search').value.toLowerCase().trim(),isG=f=='groups'
 list=(isG?groups:towns).filter(t=>title(t).toLowerCase().includes(q)&&(f=='all'||isG||(f=='online'?t.online:!t.online&&(f=='far'?t.d>radius:t.d<=radius)))).sort((a,b)=>a.st.localeCompare(b.st)||a.name.localeCompare(b.name))
 let headers=isG?['Group','Map status','Location basis','Directory']:['Host location','Status','Closest mapped group','Distance']
 $('thead').innerHTML='<tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr>'
 $('rows').innerHTML=list.map(t=>'<tr class="'+(selected===t?'active':'')+'"><td><button data-key="'+loc(t)+'">'+title(t)+'</button></td>'+(isG?'<td>'+(used.includes(t)?'Mapped':'Excluded')+'</td><td>'+(t.anchor||'Town center')+'</td><td>'+link(groupUrl(t),'View group')+'</td>':'<td class="'+(t.online?'':t.d<=radius?'near':'far')+'">'+conclusion(t)+'</td><td>'+(t.online?'—':title(t.g)+(t.g.anchor?' (proxy)':''))+'</td><td>'+(t.online?'—':dist(t.d))+'</td>')+'</tr>').join('')||'<tr><td colspan="4">No matching locations. Try a different city or state code.</td></tr>'
}
function render(){calculate();draw();detail();table()}
function choose(t){selected=t;if(view[2]<875&&t.lat&&!t.online)center(t,view[2]);render()}
function center(t,w){let [x,y]=project(t),h=w*.64;view=[Math.max(0,Math.min(875-w,x-w/2)),Math.max(5,Math.min(565-h,y-h/2)),w,h]}
$('radius').onchange=$('proxy').onchange=render;$('method').onclick=()=>$('sources').showModal();$('search').oninput=$('filter').onchange=table
$('plus').onclick=()=>{center(selected.lat?selected:towns[19],Math.max(54.6875,view[2]/2));draw()}
$('minus').onclick=()=>{center(selected.lat?selected:towns[19],Math.min(875,view[2]*2));draw()}
$('reset').onclick=()=>{view=[0,5,875,560];draw()}
let moved=false
$('map').onpointerdown=e=>{moved=false;if(view[2]<875)drag=[e.clientX,e.clientY,...view]}
$('map').onpointermove=e=>{
 if(!drag||!e.buttons)return
 let [x,y,u,v,w,h]=drag,k=w/$('map').clientWidth
 if(Math.hypot(x-e.clientX,y-e.clientY)<4)return
 moved=true;$('tip').hidden=true;view=[Math.max(0,Math.min(875-w,u+(x-e.clientX)*k)),Math.max(5,Math.min(565-h,v+(y-e.clientY)*k)),w,h];draw()
}
window.addEventListener('pointerup',()=>drag=null)
$('map').onmouseover=e=>{let a=e.target.closest('[data-key]');$('tip').hidden=!a;if(a){let t=packed(a.dataset.key);$('tip').textContent=title(t)+(groups.includes(t)?' · Group':' · Host')}}
$('map').onmouseleave=()=>$('tip').hidden=true
for(let id of ['rows','map'])$(id).onclick=e=>{let a=e.target.closest('[data-key]');if(a&&!(moved&&id=='map')){choose(packed(a.dataset.key));$('tip').hidden=true;if(id=='rows'||innerWidth<940)$('detail').scrollIntoView({block:'nearest'})}}
$('csv').onclick=()=>{
 let gs=$('filter').value=='groups',out=[gs?['Group','Mapped','Basis','Link']:['Town','Format','Nearest','Approx miles','Within radius','Miles radius','Include proxies','Trial group','Source']]
 for(let t of list)out.push(gs?[title(t),used.includes(t),t.anchor||'Town center',groupUrl(t)]:[title(t),t.online?'Online':'In person',t.online?'':title(t.g),t.online?'':t.d.toFixed(2),t.online?'':t.d<=radius,radius,$('proxy').checked,sim?title(sim):'','https://realitycheckhq.org/'])
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out.map(row=>row.map(v=>JSON.stringify(String(v))).join(',')).join('\r\n')],{type:'text/csv'}));a.download='field-atlas.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
window.refreshAtlas=()=>requestAnimationFrame(draw)
render()
new ResizeObserver(()=>{if($('map').clientWidth)draw()}).observe($('map'))

})();