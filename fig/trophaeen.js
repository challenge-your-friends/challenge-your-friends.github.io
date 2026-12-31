// CYF Trophäenzimmer – Pokale (Platz 1–3) und Medaillen (ab Platz 4), selbst gezeichnet als SVG
(function(){
// Metall-Farben: [Glanz, hell, mittel, dunkel, Schatten]
const MET={1:["#fffbe6","#ffe27a","#f2b821","#b07c0c","#6b4700"],2:["#ffffff","#f1f4f7","#c4ccd4","#8a949e","#4d555e"],3:["#fff0e0","#f6c08e","#cd7f3e","#8f4f1e","#552c0d"]};
const STEEL=["#ffffff","#e6ebf0","#a9b3bd","#6f7a85","#3d454e"];
let uid=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fit=(s,n)=>{s=String(s);return s.length>n?s.slice(0,n-1)+"…":s};
const grad=(id,c,v)=>'<linearGradient id="'+id+'"'+(v?' x1="0" x2="0" y1="0" y2="1"':' x1="0" x2="1"')+'><stop offset="0" stop-color="'+c[3]+'"/><stop offset=".22" stop-color="'+c[1]+'"/><stop offset=".34" stop-color="'+c[0]+'"/><stop offset=".5" stop-color="'+c[2]+'"/><stop offset=".78" stop-color="'+c[3]+'"/><stop offset="1" stop-color="'+c[4]+'"/></linearGradient>';
const star=(cx,cy,r,f)=>{let d="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?"L":"M")+(cx+q*Math.cos(a)).toFixed(1)+" "+(cy+q*Math.sin(a)).toFixed(1)}return '<path d="'+d+'Z" fill="'+f+'"/>'};
// Lorbeerzweig (für Medaillen)
const laurel=(cx,cy,r,f,side)=>{let s="";for(let i=0;i<7;i++){const a=side<0?Math.PI*0.58+i*0.21:Math.PI*0.42-i*0.21,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),rot=a*180/Math.PI+90+(side<0?25:-25);
  s+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="4.2" ry="1.9" transform="rotate('+rot.toFixed(0)+' '+x.toFixed(1)+' '+y.toFixed(1)+')" fill="'+f+'"/>'}return s};
// Pokal
function cup(pl,line1,line2){const c=MET[pl],g="tg"+(++uid),gv="tv"+uid,m="tm"+uid,p="tp"+uid,sh="ts"+uid;
 return '<svg viewBox="0 0 130 160" class="trophy"><defs>'+grad(g,c)+grad(p,c)
 +'<radialGradient id="'+gv+'" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".25" stop-color="'+c[1]+'"/><stop offset=".6" stop-color="'+c[2]+'"/><stop offset="1" stop-color="'+c[4]+'"/></radialGradient>'
 +'<linearGradient id="'+m+'" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#3a3f48"/><stop offset=".5" stop-color="#1c1f25"/><stop offset="1" stop-color="#0b0c0f"/></linearGradient>'
 +'<linearGradient id="'+sh+'" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<clipPath id="c'+uid+'"><path d="M30 18 H100 C100 54 86 76 65 80 C44 76 30 54 30 18 Z"/></clipPath></defs>'
 // Henkel (verschnörkelt)
 +'<path d="M32 26 C12 22 6 40 16 52 C22 60 32 62 40 64" fill="none" stroke="url(#'+g+')" stroke-width="6" stroke-linecap="round"/>'
 +'<path d="M98 26 C118 22 124 40 114 52 C108 60 98 62 90 64" fill="none" stroke="url(#'+g+')" stroke-width="6" stroke-linecap="round"/>'
 +'<circle cx="16" cy="44" r="3" fill="'+c[1]+'"/><circle cx="114" cy="44" r="3" fill="'+c[1]+'"/>'
 // Becher
 +'<path d="M30 18 H100 C100 54 86 76 65 80 C44 76 30 54 30 18 Z" fill="url(#'+g+')"/>'
 +'<g clip-path="url(#c'+uid+')"><path d="M30 34 H100 V40 H30 Z" fill="'+c[3]+'" opacity=".55"/><path d="M30 36 H100" stroke="'+c[0]+'" stroke-width=".8" opacity=".8"/>'
 +'<path d="M44 20 C42 44 48 62 58 74" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>'
 +'<rect class="shine" x="-40" y="0" width="22" height="90" fill="url(#'+sh+')" transform="skewX(-18)" opacity="0"/></g>'
 +'<ellipse cx="65" cy="18" rx="35" ry="5.5" fill="'+c[1]+'"/><ellipse cx="65" cy="18.5" rx="31" ry="3.6" fill="'+c[4]+'" opacity=".55"/>'
 // Wappen mit Stern + Platz
 +'<circle cx="65" cy="54" r="13" fill="url(#'+gv+')" stroke="'+c[4]+'" stroke-width="1"/>'+star(65,54,10.5,c[3])
 +'<text x="65" y="58.5" text-anchor="middle" font-size="12" font-weight="900" fill="'+c[0]+'" font-family="system-ui">'+pl+'</text>'
 // Stiel mit Knauf
 +'<path d="M60 80 H70 L68 88 H62 Z" fill="url(#'+g+')"/><ellipse cx="65" cy="91" rx="8" ry="4.5" fill="url(#'+g+')"/><path d="M61 94 H69 L72 104 H58 Z" fill="url(#'+g+')"/>'
 +'<path d="M46 104 H84 Q86 104 86 107 V110 H44 V107 Q44 104 46 104 Z" fill="url(#'+g+')"/>'
 // Marmor-Sockel mit Gravurschild
 +'<path d="M24 110 H106 L102 154 H28 Z" fill="url(#'+m+')"/><path d="M24 110 H106 L105 114 H25 Z" fill="#5a606b"/>'
 +'<rect x="27" y="120" width="76" height="27" rx="2" fill="url(#'+p+')" stroke="'+c[4]+'" stroke-width=".6"/>'
 +'<text x="65" y="131" text-anchor="middle" font-size="6.2" font-weight="700" fill="'+c[4]+'" font-family="system-ui" letter-spacing=".2">'+esc(fit(line1,20))+'</text>'
 +'<text x="65" y="142" text-anchor="middle" font-size="8.6" font-weight="900" fill="#2b1d05" font-family="system-ui">'+esc(fit(line2,14))+'</text></svg>'}
// Medaille (ab Platz 4): Stahl, Lorbeerkranz, gestreiftes Band, Öse
function medal(pl,line1,line2){const c=STEEL,g="mg"+(++uid),r="mr"+uid,sh="ms"+uid;
 return '<svg viewBox="0 0 130 160" class="trophy"><defs>'
 +'<radialGradient id="'+g+'" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".3" stop-color="'+c[1]+'"/><stop offset=".7" stop-color="'+c[2]+'"/><stop offset="1" stop-color="'+c[3]+'"/></radialGradient>'
 +'<linearGradient id="'+r+'" x1="0" x2="1"><stop offset="0" stop-color="#1f8f55"/><stop offset=".3" stop-color="#3ddc84"/><stop offset=".3" stop-color="#f2f4f7"/><stop offset=".42" stop-color="#f2f4f7"/><stop offset=".42" stop-color="#3ddc84"/><stop offset=".58" stop-color="#3ddc84"/><stop offset=".58" stop-color="#f2f4f7"/><stop offset=".7" stop-color="#f2f4f7"/><stop offset=".7" stop-color="#3ddc84"/><stop offset="1" stop-color="#1f8f55"/></linearGradient>'
 +'<linearGradient id="'+sh+'" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<clipPath id="c'+uid+'"><circle cx="65" cy="80" r="29"/></clipPath></defs>'
 // Band (V-Form)
 +'<path d="M40 2 H58 L72 50 H56 Z" fill="url(#'+r+')"/><path d="M90 2 H72 L58 50 H74 Z" fill="url(#'+r+')"/><path d="M58 2 L65 26 L72 2" fill="#0003"/>'
 // Öse
 +'<rect x="59" y="44" width="12" height="9" rx="3" fill="none" stroke="'+c[3]+'" stroke-width="3"/>'
 // Münze
 +'<circle cx="65" cy="80" r="30" fill="'+c[3]+'"/><circle cx="65" cy="80" r="28.5" fill="url(#'+g+')"/>'
 +'<circle cx="65" cy="80" r="22" fill="none" stroke="'+c[3]+'" stroke-opacity=".5" stroke-width="1"/>'
 +laurel(65,80,25,c[3],-1)+laurel(65,80,25,c[3],1)
 +'<text x="65" y="74" text-anchor="middle" font-size="6.5" font-weight="800" fill="'+c[4]+'" font-family="system-ui" letter-spacing=".6">PLATZ</text>'
 +'<text x="65" y="91" text-anchor="middle" font-size="19" font-weight="900" fill="'+c[4]+'" font-family="system-ui">'+pl+'</text>'
 +'<g clip-path="url(#c'+uid+')"><rect class="shine" x="-40" y="40" width="20" height="80" fill="url(#'+sh+')" transform="skewX(-18)" opacity="0"/></g>'
 // Schild
 +'<rect x="27" y="120" width="76" height="27" rx="3" fill="#1c1f25" stroke="#4a5160"/>'
 +'<text x="65" y="131" text-anchor="middle" font-size="6.2" font-weight="700" fill="#aab3bd" font-family="system-ui" letter-spacing=".2">'+esc(fit(line1,20))+'</text>'
 +'<text x="65" y="142" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff" font-family="system-ui">'+esc(fit(line2,14))+'</text></svg>'}
window.trophySvg=(pl,month,name)=>pl<=3?cup(pl,"CYF "+month,name):medal(pl,"CYF "+month,name);
})();
