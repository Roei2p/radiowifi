// The radio's touchscreen, redrawn as SVG. Shared by the shop and by the marketing videos.
const STATIONS=[
 {id:'disco',en:'Disco',he:'דיסקו',c:'#2437c9'},
 {id:'lofi',en:'Lo-Fi',he:'לואו־פיי',c:'#7a3fc4'},
 {id:'bossa',en:'Bossa',he:'בוסה נובה',c:'#0f8f86'},
 {id:'rock',en:'Rock',he:'רוק',c:'#c23a35'}];
// s: {pos, t, vol, time, playing, view:'home'|'alarm', alarm:'07:00', alarmOn, amp}
function UI(s){
 const n=STATIONS.length,W=720,H=480,cx=212,cy=196,bars=[],amp=s.playing?(s.amp??1):0,C='#47d7ee',w='#f4fbff';
 for(let i=0;i<14;i++){const v=5+amp*30*Math.abs(Math.sin(s.t*(4.2+i%5)+i*1.7)*Math.cos(s.t*2.1+i*.6));bars.push(`<rect x="${128+i*12.5}" y="${340-v}" width="8.5" height="${v}" rx="2" fill="${C}"/>`)}
 const st=[];for(let k=-2;k<=2;k++){const b=Math.round(s.pos)+k,d=b-s.pos,S=STATIONS[((b%n)+n)%n],a=Math.abs(d),r=88-Math.min(1,a)*44;if(a<1.7)st.push(`<g opacity="${Math.max(0,1-Math.max(0,a-.9)*1.2)}"><circle cx="${cx+d*172}" cy="${cy}" r="${r}" fill="${S.c}"/><text x="${cx+d*172}" y="${cy+r*.13}" font-size="${r*.44}" text-anchor="middle" font-weight="600" fill="${w}">${S.en}</text></g>`)}
 const home=`<g clip-path="url(#dl)">${st.join('')}</g><path d="M116 200a96 96 0 0 1 192 0" fill="none" stroke="${w}" stroke-width="11"/>
 <g fill="${C}"><rect x="102" y="176" width="27" height="58" rx="10"/><rect x="295" y="176" width="27" height="58" rx="10"/></g><g fill="${w}"><rect x="111" y="188" width="10" height="34" rx="5"/><rect x="303" y="188" width="10" height="34" rx="5"/></g>${bars.join('')}
 <g stroke="#ffcf4a" stroke-width="6" stroke-linecap="round">${[...Array(9)].map((_,i)=>{const a=(-200+i*28+(s.t*9%28))*Math.PI/180;return`<path d="M${596+46*Math.cos(a)} ${112+46*Math.sin(a)}L${596+60*Math.cos(a)} ${112+60*Math.sin(a)}"/>`}).join('')}</g><circle cx="596" cy="112" r="34" fill="#ffcf4a"/>
 <path d="M498 172a29 29 0 0 1 4-57 42 42 0 0 1 80-7 33 33 0 0 1 9 64z" fill="#e8f6fb"/>
 <text x="554" y="244" font-size="66" text-anchor="middle" font-weight="600" fill="${w}">18°C</text><text x="554" y="282" font-size="25" text-anchor="middle" font-weight="500" fill="#8fb4ff">TEL AVIV</text>`;
 const alarm=`<text x="360" y="222" font-size="140" text-anchor="middle" font-weight="600" fill="${w}">${s.alarm||'07:00'}</text><g transform="translate(360 292)"><text x="-20" y="10" font-size="30" text-anchor="end" fill="#8fb4ff">ALARM ${s.alarmOn?'ON':'OFF'}</text><rect x="6" y="-20" width="84" height="42" rx="21" fill="${s.alarmOn?C:'#33407c'}"/><circle cx="${s.alarmOn?69:27}" cy="1" r="16" fill="${w}"/></g>`;
 const vx=90+430*s.vol/100;
 return `<svg viewBox="0 0 720 480" width="100%" height="100%" font-family="Rubik,Arial,sans-serif" direction="ltr" aria-hidden="true"><defs><linearGradient id="dg" x2="0" y2="1"><stop stop-color="#0a1c5c"/><stop offset="1" stop-color="#050f38"/></linearGradient><clipPath id="dl"><rect y="70" width="412" height="260"/></clipPath></defs><rect width="720" height="480" fill="url(#dg)"/>
 <g font-size="25" font-weight="600" fill="${w}"><text x="24" y="42">${s.time||'16:11'}</text><rect x="118" y="22" width="46" height="23" rx="5" fill="none" stroke="${C}" stroke-width="3"/><rect x="123" y="27" width="31" height="13" fill="${C}"/><text x="176" y="42" font-size="21" fill="#a9c4ff">84%</text><circle cx="262" cy="34" r="6" fill="${s.playing?'#ff5a4a':'#5d6fae'}"/><text x="278" y="42" font-size="22">LIVE</text></g>
 <g fill="none" stroke="${w}" stroke-width="4" stroke-linecap="round"><path d="M560 31a22 22 0 0 1 32 0M567 38a12 12 0 0 1 18 0"/></g><circle cx="576" cy="45" r="3" fill="${w}"/><g fill="${w}"><rect x="614" y="38" width="6" height="8"/><rect x="624" y="33" width="6" height="13"/><rect x="634" y="28" width="6" height="18"/><rect x="644" y="22" width="6" height="24"/></g><circle cx="688" cy="34" r="12" fill="none" stroke="#ff6d7c" stroke-width="4"/><path d="M688 18v14" stroke="#ff6d7c" stroke-width="4"/><path d="M0 62H720" stroke="#243580" stroke-width="2"/>
 ${s.view==='alarm'?alarm:home}
 <path d="M34 374h28" stroke="${w}" stroke-width="6"/><path d="M90 374H520" stroke="#2b3b86" stroke-width="7"/><path d="M90 374H${vx}" stroke="${C}" stroke-width="7"/><rect x="${vx-4}" y="358" width="8" height="32" rx="3" fill="${C}"/><path d="M560 374h30M575 359v30" stroke="${w}" stroke-width="6"/><text x="640" y="384" font-size="28" text-anchor="middle" fill="#8fb4ff">${Math.round(s.vol)}</text>
 <g fill="#0b1f63" stroke="#2b3f95" stroke-width="2"><rect x="14" y="408" width="222" height="60" rx="8" ${s.view==='alarm'?'fill="#1d3aa0"':''}/><rect x="249" y="408" width="222" height="60" rx="8"/><rect x="484" y="408" width="222" height="60" rx="8"/></g>
 <g fill="none" stroke="${w}" stroke-width="4" stroke-linecap="round"><circle cx="125" cy="439" r="16"/><path d="M125 430v9l6 4M107 424l8-7M143 424l-8-7M113 453l-4 5M137 453l4 5"/>${s.playing?'<path d="M352 426v25M368 426v25" stroke-width="7"/>':'<path d="M352 425l20 13-20 13z" fill="#f4fbff"/>'}</g>
 <g stroke="${w}" stroke-width="6" stroke-linecap="round">${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return`<path d="M${595+13*Math.cos(a)} ${438+13*Math.sin(a)}L${595+18*Math.cos(a)} ${438+18*Math.sin(a)}"/>`}).join('')}</g><circle cx="595" cy="438" r="10" fill="none" stroke="${w}" stroke-width="7"/></svg>`}
// CSS matrix3d that maps a w×h box onto the quad [tl,tr,br,bl]
function warp(w,h,q){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,e=y3-y2,f=y0-y1+y2-y3,D=a*e-b*d,g=(c*e-b*f)/D,k=(a*f-c*d)/D;
 return`matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+k*x3)/h,(y3-y0+k*y3)/h,0,k/h,0,0,1,0,x0,y0,0,1].map(v=>+v.toFixed(9)).join(',')})`}
