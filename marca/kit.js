/* kit da marca hologram: componentes do manual (geometria, forma sobre gravura, formas com textura, gráficos).
   Uso: <svg data-kit="chart" data-c="linha"></svg> · data-kit="fsg" data-b="belt" · data-kit="abst" data-k="star" · data-kit="geo" data-p="faixa" */
(()=>{
const DEFS=`<radialGradient id="sh"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="gloss" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></radialGradient><linearGradient id="mug" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".18" stop-color="#fff" stop-opacity=".25"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><linearGradient id="gH" x1="0" x2="1"><stop offset="0" stop-color="#E6EE94"/><stop offset=".52" stop-color="#C3AEFF"/><stop offset="1" stop-color="#86DDEA"/></linearGradient><radialGradient id="gHo" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#E6EE94"/><stop offset=".65" stop-color="#C3AEFF"/><stop offset="1" stop-color="#4FA9B8"/></radialGradient><radialGradient id="gAm" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FBFCEA"/><stop offset=".45" stop-color="#E6EE94"/><stop offset="1" stop-color="#8E9632"/></radialGradient><radialGradient id="gLi" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#F6F2FF"/><stop offset=".45" stop-color="#C3AEFF"/><stop offset="1" stop-color="#5B3FC0"/></radialGradient><radialGradient id="gCi" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#F0FCFD"/><stop offset=".45" stop-color="#86DDEA"/><stop offset="1" stop-color="#1D8592"/></radialGradient><filter id="tex" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 -.25" result="d"/><feComposite in="d" in2="SourceAlpha" operator="in" result="dm"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dm"/></feMerge></filter><filter id="nz" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .14 0"/></filter><filter id="bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="45"/></filter><filter id="ds" x="-20%" y="-20%" width="140%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#2B2A27" flood-opacity=".16"/></filter>`;
const host=document.createElementNS('http://www.w3.org/2000/svg','svg');host.setAttribute('width','0');host.setAttribute('height','0');host.setAttribute('aria-hidden','true');host.style.position='absolute';host.innerHTML='<defs>'+DEFS+'</defs>';document.body.prepend(host);
const C={pd:'#F2F0EB',pd2:'#E6E3DC',cz:'#B8B4AB',gf:'#2B2A27',pt:'#111110',br:'#FFFFFF',am:'#E6EE94',amp:'#5E6420',li:'#C3AEFF',lip:'#4B2FA8',ci:'#86DDEA',cip:'#0E6F7A'};
const B='marca/';
const IL=(n,v,x,y,s,op=1)=>`<image href="${B}ilustra/${n}-${v}.svg" x="${x}" y="${y}" width="${s}" height="${s}" opacity="${op}"/>`;
const R=(x,y,w,h,f,r=0,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ex}/>`;
const T=(x,y,s,t,f=C.pt,ex='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="Raleway,Arial,sans-serif" ${ex}>${t}</text>`;
const TS=(x,y,s,t,f=C.pt,ex='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="Instrument Serif,Georgia,serif" font-style="italic" ${ex}>${t}</text>`;
const SH=(cx,cy,rx,ry,o=1)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#sh)" opacity="${o}"/>`;
const STAR=(cx,cy,s,f)=>`<path transform="translate(${cx} ${cy}) scale(${s/60})" d="M0 -60C4 -9 8 -4 50 0C8 4 4 9 0 60C-4 9 -8 4 -50 0C-8 -4 -4 -9 0 -60Z" fill="${f}"/>`;
const ORB=(cx,cy,s,f)=>`<path transform="translate(${cx-s/2} ${cy-s*171/352}) scale(${s/176})" fill="${f}" fill-rule="evenodd" d="M 176 85.5 C 176 132.72 136.6 171 88 171 C 39.4 171 0 132.72 0 85.5 C 0 38.28 39.4 0 88 0 C 136.6 0 176 38.28 176 85.5Z M 155.34 56.85 C 143.64 30.82 117.21 14 88 14 C 58.79 14 32.36 30.82 20.66 56.85 C 37.38 46.8 62.03 41 88 41 C 113.97 41 138.62 46.8 155.34 56.85Z M 161.5 85.5 C 161.5 102.34 128.59 116 88 116 C 47.41 116 14.5 102.34 14.5 85.5 C 14.5 68.66 47.41 55 88 55 C 128.59 55 161.5 68.66 161.5 85.5Z M 155.34 114.15 C 143.64 140.18 117.21 157 88 157 C 58.79 157 32.36 140.18 20.66 114.15 C 37.38 124.2 62.03 130 88 130 C 113.97 130 138.62 124.2 155.34 114.15Z"/>`;
const SHP=(k,x,y,s,f,bg)=>{const h=s/2;let o=bg?R(x,y,s,s,bg):'';
 if(k==='sq')o+=R(x,y,s,s,f);
 else if(k==='bow')o+=`<path d="M${x} ${y}L${x+h} ${y+h}L${x} ${y+s}ZM${x+s} ${y}L${x+h} ${y+h}L${x+s} ${y+s}Z" fill="${f}"/>`;
 else if(k==='hour')o+=`<path d="M${x} ${y}L${x+s} ${y}L${x+h} ${y+h}ZM${x} ${y+s}L${x+s} ${y+s}L${x+h} ${y+h}Z" fill="${f}"/>`;
 else if(k==='tri')o+=`<path d="M${x} ${y}L${x+s} ${y+s}L${x} ${y+s}Z" fill="${f}"/>`;
 else if(k==='tri2')o+=`<path d="M${x+s} ${y}L${x+s} ${y+s}L${x} ${y+s}Z" fill="${f}"/>`;
 else if(k==='ci')o+=`<circle cx="${x+h}" cy="${y+h}" r="${h}" fill="${f}"/>`;
 else if(k==='qc')o+=`<path d="M${x} ${y+s}L${x} ${y}A${s} ${s} 0 0 1 ${x+s} ${y+s}Z" fill="${f}"/>`;
 else if(k==='hc')o+=`<path d="M${x} ${y+s}A${h} ${h} 0 0 1 ${x+s} ${y+s}Z" fill="${f}"/>`;
 else if(k==='el')o+=`<ellipse cx="${x+h}" cy="${y+h}" rx="${h}" ry="${h*.42}" fill="${f}"/>`;
 else if(k==='st')o+=STAR(x+h,y+h,h*.95,f);
 else if(k==='orb')o+=ORB(x+h,y+h,s*.86,f);
 return `<g class="kmod">${o}</g>`};
const GRID=(x,y,s,cols,cells)=>cells.map((c,i)=>{const cx=x+(i%cols)*s,cy=y+Math.floor(i/cols)*s;if(!c)return '';if(c[0]==='ill')return R(cx,cy,s,s,C.pt)+IL(c[1],'giz',cx+s*.06,cy+s*.06,s*.88);return SHP(c[0],cx,cy,s,c[1],c[2])}).join('');
const uid=()=>'k'+Math.random().toString(36).slice(2,8);
const AURA=(x,y,w,h,base,blobs,r=0)=>{const id=uid();return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">${R(x,y,w,h,base)}${blobs.map(([cx,cy,rr,c,o=1])=>`<circle cx="${x+cx*w}" cy="${y+cy*h}" r="${rr*Math.max(w,h)}" fill="${c}" opacity="${o}" filter="url(#bl)"/>`).join('')}${R(x,y,w,h,'#fff',0,'filter="url(#nz)"')}</g>`};
const TEX=s=>`<g filter="url(#tex)">${s}</g>`;
const ICO={
 sphere:(cx,cy,r,g)=>SH(cx,cy+r*1.08,r*.8,r*.14,.7)+TEX(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})"/>`),
 star:(cx,cy,r,g)=>SH(cx,cy+r*1.12,r*.6,r*.1,.6)+TEX(`<path transform="translate(${cx} ${cy}) scale(${r/60})" d="M0 -60C4 -9 8 -4 50 0C8 4 4 9 0 60C-4 9 -8 4 -50 0C-8 -4 -4 -9 0 -60Z" fill="url(#${g})"/>`),
 bow:(cx,cy,r,g)=>SH(cx,cy+r*1.1,r*.9,r*.12,.6)+TEX(`<path d="M${cx-r} ${cy-r}L${cx} ${cy}L${cx-r} ${cy+r}ZM${cx+r} ${cy-r}L${cx} ${cy}L${cx+r} ${cy+r}Z" fill="url(#${g})"/>`),
 ring:(cx,cy,r,g)=>SH(cx,cy+r*1.12,r*.8,r*.12,.6)+TEX(`<path fill-rule="evenodd" fill="url(#${g})" d="M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0ZM${cx-r*.5} ${cy}a${r*.5} ${r*.5} 0 1 0 ${r} 0a${r*.5} ${r*.5} 0 1 0 ${-r} 0Z"/>`),
 orb:(cx,cy,r,g)=>SH(cx,cy+r*1.1,r*.8,r*.12,.6)+TEX(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})"/><ellipse cx="${cx}" cy="${cy}" rx="${r*1.02}" ry="${r*.34}" fill="none" stroke="#0E6F7A" stroke-opacity=".55" stroke-width="${r*.09}"/>`)
};
const PAP='#FAF8F3',HL='#DDD9D0';
const CAP=(x,y,t,f=C.gf,ex='')=>`<text x="${x}" y="${y}" font-size="10" letter-spacing="1.3" fill="${f}" font-family="Raleway,Arial,sans-serif" font-weight="600" ${ex}>${t.toUpperCase()}</text>`;
const MUL=s=>`<g style="mix-blend-mode:multiply">${s}</g>`;
const HG=(x0,y0,x1,y1,ny)=>Array.from({length:ny+1},(_,i)=>{const y=y0+(y1-y0)*i/ny;return `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${HL}" stroke-width="1"/>`}).join('');
const NOTE='dados de exemplo';
const CH={
 linha(){const v=[38,52,47,66,81,96],m=['jul','ago','set','out','nov','dez'],X=i=>56+i*62,Y=n=>236-n/110*160;const pts=v.map((n,i)=>`${X(i)},${Y(n)}`).join(' ');
  return CAP(24,34,'Agendados por mês · belt')+HG(56,76,366,236,4)+[0,40,80].map(n=>T(48,Y(n)+4,10,n,C.cz,'text-anchor="end"')).join('')+
   `<polygon class="kfill" points="${X(0)},236 ${pts} ${X(5)},236" fill="${C.li}" opacity=".35"/><polyline class="kdraw" pathLength="1" points="${pts}" fill="none" stroke="${C.lip}" stroke-width="1.6"/>`+
   v.map((n,i)=>STAR(X(i),Y(n),i===5?11:6,i===5?C.lip:C.li)).join('')+m.map((t,i)=>CAP(X(i),258,t,C.gf,'text-anchor="middle" font-size="9"')).join('')+
   `<line x1="${X(3)}" y1="${Y(66)-10}" x2="${X(3)-50}" y2="${Y(66)-52}" stroke="${C.gf}" stroke-width=".8"/>`+IL('nautilo','tinta',X(3)-118,Y(66)-88,56)+TS(X(3)-48,Y(66)-40,13,'campanha de retorno',C.gf)+
   TS(X(5)+8,Y(96)-10,20,'96',C.lip)+CAP(366,284,NOTE,C.cz,'text-anchor="end" font-size="8"')},
 validado(){const a=[24,36,50,63,80,98],z=[12,16,21,26,31,37],X=i=>52+i*62,Y=n=>236-n/110*160,P=v=>v.map((n,i)=>`${X(i)},${Y(n)}`).join(' ');
  return CAP(24,34,'Agendamentos por mês · belt')+HG(52,76,362,236,4)+
   `<polygon class="kfill" points="${X(0)},236 ${P(a)} ${X(5)},236" fill="${C.li}" opacity=".35"/>`+
   `<polyline points="${P(z)}" fill="none" stroke="${C.cz}" stroke-width="1.6" stroke-dasharray="4 5" stroke-linecap="round"/>`+
   z.map((n,i)=>`<circle cx="${X(i)}" cy="${Y(n)}" r="2.4" fill="${C.cz}"/>`).join('')+
   `<polyline class="kdraw" pathLength="1" points="${P(a)}" fill="none" stroke="${C.lip}" stroke-width="1.6"/>`+
   a.map((n,i)=>STAR(X(i),Y(n),i===5?11:6,i===5?C.lip:C.li)).join('')+
   TS(X(5)-6,Y(98)-16,15,'validado',C.lip,'text-anchor="end"')+TS(X(5)-4,Y(37)+22,15,'do zero',C.gf,'text-anchor="end" opacity=".6"')+
   ['mês 1','2','3','4','5','6'].map((t,i)=>CAP(X(i),258,t,C.gf,'text-anchor="middle" font-size="9"')).join('')+CAP(376,284,'curva ilustrativa',C.cz,'text-anchor="end" font-size="8"')},
 barras(){const d=[['Reels',82],['Carrossel',64],['Stories',47],['Foto',31],['Live',22]],X=i=>78+i*66,Y=n=>236-n/100*150;
  return CAP(24,34,'Alcance por formato · halo')+HG(50,86,370,236,3)+d.map(([t,n],i)=>`<line x1="${X(i)}" y1="236" x2="${X(i)}" y2="${Y(n)}" stroke="${C.pt}" stroke-width="1.2"/>`+`<circle class="kpop" cx="${X(i)}" cy="${Y(n)}" r="${8+n/8}" fill="${C.am}" style="mix-blend-mode:multiply"/>`+T(X(i),Y(n)+4,10,n,C.pt,'text-anchor="middle" font-weight="600"')+CAP(X(i),258,t,C.gf,'text-anchor="middle" font-size="9"')).join('')+CAP(366,284,NOTE,C.cz,'text-anchor="end" font-size="8"')},
 dispersao(){const d=[[1,12,9],[2,18,11],[2.5,15,8],[3,26,14],[4,30,12],[4.5,38,16],[5,36,10],[6,47,18],[7,52,13],[8,61,20]],X=a=>60+a/8.5*300,Y=b=>236-b/70*150;
  return CAP(24,34,'Investimento × agendamentos · One')+HG(60,86,366,236,3)+`<line x1="60" y1="236" x2="366" y2="236" stroke="${C.gf}"/>`+
   `<line x1="${X(.6)}" y1="${Y(8)}" x2="${X(8.4)}" y2="${Y(64)}" stroke="${C.cip}" stroke-width="1" stroke-dasharray="4 4"/>`+
   d.map(([a,b,r])=>`<circle class="kpop" cx="${X(a)}" cy="${Y(b)}" r="${r*.7}" fill="${C.ci}" opacity=".85" style="mix-blend-mode:multiply"/><circle cx="${X(a)}" cy="${Y(b)}" r="1.6" fill="${C.pt}"/>`).join('')+
   CAP(366,258,'investimento →',C.gf,'text-anchor="end" font-size="9"')+CAP(60,74,'↑ agendados',C.gf,'font-size="9"')+CAP(366,284,NOTE,C.cz,'text-anchor="end" font-size="8"')},
 aneis(){const R3=[[C.am,'halo',1],[C.li,'belt',.75],[C.ci,'One',.5]],cx=130,cy=160;
  const arc=(r,p,c)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${HL}" stroke-width="13"/><circle class="kring" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="13" pathLength="1" stroke-dasharray="${p} 1" style="--p:${p}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>`;
  return CAP(24,34,'Andamento do projeto · One')+R3.map(([c,n,p],i)=>arc(86-i*20,p,c)).join('')+ORB(cx,cy,48,C.pt)+
   R3.map(([c,n,p],i)=>`<circle cx="262" cy="${120+i*36}" r="7" fill="${c}"/>`+T(278,124+i*36,13,n,C.pt,'font-weight="600"')+TS(366,125+i*36,17,`${p*100}%`,C.pt,'text-anchor="end"')).join('')+CAP(366,284,NOTE,C.cz,'text-anchor="end" font-size="8"')},
 meia(){const cx=200,cy=210,r=120,p=.72,a=Math.PI*(1-p),ex=cx+r*Math.cos(a),ey=cy-r*Math.sin(a);
  return CAP(24,34,'Meta de agendamentos do mês · belt')+`<path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="${HL}" stroke-width="26"/><path class="kdraw" pathLength="1" d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${C.li}" stroke-width="26"/>`+STAR(ex,ey,16,C.lip)+
   TS(cx,cy-18,58,'72%',C.pt,'text-anchor="middle"')+CAP(cx,cy+30,'96 de 133 agendados',C.gf,'text-anchor="middle"')+CAP(366,284,NOTE,C.cz,'text-anchor="end" font-size="8"')},
 funil(){const d=[['Contatos',412,'sq'],['Qualificados',210,'bow'],['Agendados',96,'ci'],['Compareceram',81,'st']];
  return CAP(24,34,'Do contato à consulta · belt')+d.map(([t,n,s],i)=>{const y=70+i*48,w=n/412*170;return CAP(24,y+22,t,C.gf,'font-size="9"')+`<rect class="kbar" x="130" y="${y}" width="${w}" height="30" fill="${i%2?'#E3D9FF':C.li}"/>`+SHP(s,130+w+6,y,30,C.lip,'none')+TS(130+w+46,y+22,18,n,C.pt)}).join('')+CAP(366,284,NOTE,C.cz,'text-anchor="end" font-size="8"')}
};
const FSG={hologram:['cristal',`<rect x="70" y="190" width="150" height="150" fill="url(#gH)"/>`],halo:['radiolario',`<circle cx="150" cy="150" r="92" fill="${C.am}"/>`],belt:['nautilo',STAR(258,160,105,C.li)],one:['armilar',`<circle cx="250" cy="250" r="100" fill="${C.ci}"/>`]};
const ABST={sphere:['gHo','#F7F5F2',[[.2,.2,.5,C.am,.8],[.9,.9,.5,C.ci,.7]]],star:['gLi','#F6F2FF',[[.8,.2,.5,C.li,.8],[.1,.9,.4,C.am,.5]]],bow:['gAm','#FBFCEA',[[.3,.1,.5,C.am,.8],[.9,.9,.4,C.li,.4]]],ring:['gCi','#F0FCFD',[[.2,.8,.5,C.ci,.8],[.9,.1,.4,C.li,.5]]],orb:['gCi','#F0FCFD',[[.2,.2,.5,C.ci,.8],[.8,.9,.4,C.am,.4]]]};
const GEO={
 faixa:[12,[['ci',C.am,C.pt],['sq',C.pd],['bow',C.pt,C.pd],['ill','radiolario'],['hc',C.li,C.pd],['st',C.pt,C.li],['sq',C.pt],['el',C.ci,C.pt],['tri',C.pt,C.ci],['ill','armilar'],['qc',C.am,C.pd],['hour',C.pt,C.am],
  ['tri2',C.am,C.pd],['ill','cristal'],['qc',C.pt,C.li],['sq',C.li],['ci',C.pt,C.pd],['bow',C.ci,C.pt],['hc',C.pt,C.am],['sq',C.pd2],['orb',C.pt,C.ci],['st',C.am,C.pt],['ci',C.li,C.pt],['ill','nautilo']]],
 halo:[6,[['bow',C.am,C.pd],['ill','radiolario'],['hour',C.pt,C.am],['sq',C.am],['tri',C.pt,C.pd],['ci',C.am,C.pt]]],
 belt:[6,[['st',C.pt,C.li],['sq',C.li],['ill','nautilo'],['tri2',C.li,C.pt],['bow',C.pt,C.pd],['st',C.li,C.pd]]],
 one:[6,[['ci',C.ci,C.pt],['el',C.pt,C.pd],['ill','armilar'],['hc',C.ci,C.pd],['orb',C.pt,C.ci],['sq',C.ci]]]
};
function render(el){const k=el.dataset.kit;let vb,s='';
 if(k==='chart'){vb='0 0 400 300';s=R(0,0,400,300,el.dataset.bg||PAP)+(CH[el.dataset.c]||(()=>''))();}
 else if(k==='fsg'){const [il,sh]=FSG[el.dataset.b||'belt'];vb='0 0 400 400';s=R(0,0,400,400,el.dataset.bg||PAP)+IL(il,'tinta',40,40,320)+MUL(`<g class="kshape">${sh}</g>`)+(el.dataset.cap!=='0'?CAP(24,380,el.dataset.b==='one'?'One':(el.dataset.b||'belt'),C.gf):'');}
 else if(k==='abst'){const kk=el.dataset.k||'star';const [g,b,bl]=ABST[kk];vb='0 0 400 400';s=AURA(0,0,400,400,b,bl)+`<g class="kfloat">${ICO[kk==='orb'?'orb':kk](200,190,105,g)}</g>`;}
 else if(k==='ico'){const kk=el.dataset.k||'star';const g={sphere:'gHo',star:'gLi',bow:'gAm',ring:'gCi',orb:'gCi'}[kk];vb='0 0 240 240';s=`<g class="kfloat">${ICO[kk](120,108,78,g)}</g>`;}
 else if(k==='geo'){const [cols,cells]=GEO[el.dataset.p||'faixa'];const rows=Math.ceil(cells.length/cols);vb=`0 0 ${cols*100} ${rows*100}`;s=GRID(0,0,100,cols,cells);}
 el.setAttribute('viewBox',vb);el.setAttribute('xmlns','http://www.w3.org/2000/svg');if(!el.getAttribute('role'))el.setAttribute('role','img');el.innerHTML=s;el.classList.add('kit');}
document.querySelectorAll('svg[data-kit]').forEach(render);
/* entrada: desenha quando aparece */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('kin');io.unobserve(e.target)}}),{threshold:.25}):null;
document.querySelectorAll('svg.kit').forEach(e=>io?io.observe(e):e.classList.add('kin'));
/* geometria viva: módulos giram devagar */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const mods=[...document.querySelectorAll('svg[data-kit="geo"] .kmod')];
 setInterval(()=>{if(!mods.length)return;const m=mods[Math.floor(Math.random()*mods.length)];m.classList.remove('flip');void m.getBBox();m.classList.add('flip');},1400);}
})();
