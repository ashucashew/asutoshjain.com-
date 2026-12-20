// Public town labels, Nov 13–15 2026 and Dec 20 group directory. Approximate geographic anchors.
const parseRows=(rows)=>rows.trim().split('\n').map((line,i)=>{let [name,st,lat,lon,slug,anchor]=line.split('|');return {name,st,lat:+lat,lon:+lon,slug,anchor,online:slug==='remote',i}})
const towns=parseRows(`Anchorage|AK|61.22|-149.90
Huntsville|AL|34.73|-86.59
Phoenix|AZ|33.45|-112.07
Novato|CA|38.11|-122.57
Visalia|CA|36.33|-119.29
Santa Monica|CA|34.02|-118.49
Long Beach|CA|33.77|-118.19|remote
Palm Desert|CA|33.72|-116.37
Carnelian Bay|CA|39.23|-120.08
Grass Valley|CA|39.22|-121.06
Washington|DC|38.91|-77.04
Logan Township|NJ|39.76|-75.35
Wilmington|DE|39.74|-75.55
Marietta|GA|33.95|-84.55
Atlanta|GA|33.75|-84.39
Cedar Rapids|IA|41.98|-91.67
Dubuque|IA|42.5|-90.66
Boise|ID|43.61|-116.20
Osburn|ID|47.51|-116.00
Chicago|IL|41.88|-87.63
Highland Park|IL|42.18|-87.8
Arlington Heights|IL|42.09|-87.98
Evansville|IN|37.97|-87.57
Winchester|MA|42.45|-71.14
Brookline|MA|42.33|-71.12
Westminster|MD|39.58|-77
Columbia|MD|39.2|-76.86
Grand Rapids|MI|42.96|-85.67|remote
Ava|MO|36.95|-92.66
Shelby|MT|48.51|-111.86
Asheville|NC|35.60|-82.55
Weaverville|NC|35.70|-82.56
Lincoln|NE|40.81|-96.70
Omaha|NE|41.26|-95.94
Dover|NH|43.20|-70.87
Hanover|NH|43.70|-72.29
Wilmot|NH|43.45|-71.91
Albuquerque|NM|35.08|-106.65
Las Vegas|NV|36.17|-115.14
New York|NY|40.71|-74.01
Brooklyn|NY|40.68|-73.95
Cleveland|OH|41.50|-81.69
Portland|OR|45.52|-122.68
Providence|RI|41.82|-71.41
Greenville|RI|41.87|-71.55
Beresford|SD|43.08|-96.77|remote
Austin|TX|30.27|-97.74
Dickinson|TX|29.46|-95.05
Windcrest|TX|29.52|-98.38
Jericho|VT|44.50|-72.99
Issaquah|WA|47.53|-122.03
Cody|WY|44.53|-109.06
Cheyenne|WY|41.14|-104.82
Saugerties|NY|42.08|-73.95
Fletcher|NC|35.43|-82.50
Seattle|WA|47.61|-122.33
St. Petersburg|FL|27.77|-82.64|remote
Orlando|FL|28.54|-81.38`)
const groups=parseRows(`Los Angeles|CA|34.05|-118.24|los-angeles
Atlanta|GA|33.75|-84.39|atlanta
Boise|ID|43.61|-116.20|boise
Baltimore|MD|39.29|-76.61|baltimore
Columbia|MD|39.20|-76.86|columbiamd
Westminster|MD|39.58|-77|westminster
Greater Boston|MA|42.36|-71.06|greater-boston|Boston
Rochester|MN|44.02|-92.47|rochester
Lincoln|NE|40.81|-96.7|lincoln
South Jersey|NJ|39.83|-75.14|southjersey|Woodbury
Albuquerque|NM|35.08|-106.65|albuquerque
Hudson Valley|NY|41.70|-73.93|hudsonvalley|Poughkeepsie
NYC|NY|40.71|-74.01|nyc
Cincinnati|OH|39.10|-84.51|cincinnati
Oregon|OR|||oregon|Statewide
Nashville|TN|36.16|-86.78|nashville
Austin|TX|30.27|-97.74|austin
San Antonio|TX|29.42|-98.49|san-antonio
HIC-UVA|VA|38.04|-78.51|uva
Tri-Cities|WA|46.21|-119.14|tri-cities-wa|Kennewick`)
const states={CA:'california',IA:'iowa',NV:'nevada'}
function project({lat,lon,st}){
  if(st=='AK')return [116+(lon+151)*3,473-(lat-63)*6.6]
  if(st=='HI')return [217+(lon+157)*7,495-(lat-21)*7]
  let r=Math.PI/180,n=.602837,rho=Math.sqrt(1.35122-2*n*Math.sin(lat*r))/n,theta=n*(lon+96)*r
  return [453+1090*rho*Math.sin(theta),276+1090*(rho*Math.cos(theta)-1.274)]
}
function miles(a,b){
 const rad=Math.PI/180
 let h=Math.sin((b.lat-a.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2
 return 7917.6*Math.asin(Math.sqrt(h))
}
