import type { CSSProperties } from 'react';

type Garland = { id:number;side:'left'|'right';top:string;start:number;c1:number;c2:number;end:number;delay:number };
// Four separate garlands, each a downward-sagging curve. The right pair is a
// true horizontal reflection, so the loose ends remain outside the viewport.
const GARLANDS:Garland[]=[
  {id:0,side:'left',top:'-1%',start:15,c1:91,c2:126,end:91,delay:0},
  {id:1,side:'left',top:'0%',start:72,c1:143,c2:164,end:132,delay:.16},
  {id:2,side:'right',top:'-1%',start:17,c1:82,c2:131,end:86,delay:.08},
  {id:3,side:'right',top:'1%',start:77,c1:151,c2:157,end:126,delay:.24},
];
const FLAGS=[.19,.43,.72,.91];
const BULBS=[.08,.34,.61,.86];

function GarlandArt({item,bulbsOn}:{item:Garland;bulbsOn:boolean}){
  const path=`M -42 ${item.start} C 205 ${item.c1}, 520 ${item.c2}, 842 ${item.end}`;
  const yAt=(t:number)=>(1-t)**3*item.start+3*(1-t)**2*t*item.c1+3*(1-t)*t*t*item.c2+t**3*item.end;
  const mirrored=item.side==='right';
  return <svg className="garland-art" viewBox="0 0 800 230" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id={`wire-${item.id}`} x2="0" y2="1"><stop stopColor="#66502b"/><stop offset=".48" stopColor="#e3c77f"/><stop offset="1" stopColor="#806234"/></linearGradient>
      <linearGradient id={`gold-flag-${item.id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff3c7"/><stop offset=".28" stopColor="#e4c36f"/><stop offset=".62" stopColor="#a77b30"/><stop offset=".82" stopColor="#f4dc91"/><stop offset="1" stopColor="#9c702c"/></linearGradient>
      <linearGradient id={`glass-${item.id}`} x1="0" x2="1"><stop stopColor="#fff" stopOpacity=".35"/><stop offset=".35" stopColor="#fff8d8"/><stop offset=".7" stopColor="#fff0b0"/><stop offset="1" stopColor="#a6782d"/></linearGradient>
      <radialGradient id={`glow-${item.id}`}><stop stopColor="#ffd987" stopOpacity=".5"/><stop offset="1" stopColor="#ffd987" stopOpacity="0"/></radialGradient>
    </defs>
    <g transform={mirrored?'translate(800 0) scale(-1 1)':undefined}>
      <path d={path} transform="translate(0 1.5)" fill="none" stroke="#17130c" strokeWidth="3" opacity=".8"/>
      <path d={path} fill="none" stroke={`url(#wire-${item.id})`} strokeWidth="1.45"/>
      {FLAGS.map((t,i)=>{
        const x=t*800,y=yAt(t),w=i%2?25:31,h=i%2?42:52,filled=(i+item.id)%2===0;
        return <g key={`flag-${i}`} transform={`translate(${x} ${y}) rotate(${i%2?1.8:-1.2})`}>
          <path d={`M0 -2v4M${w} -2v4`} stroke="#d7ba74" strokeWidth=".8"/>
          <path d={`M0 1 L${w} 1 L${w*.5} ${h} Z`} fill={filled?`url(#gold-flag-${item.id})`:'rgba(0,0,0,.22)'} stroke="#d8b967" strokeWidth="1.25"/>
          {filled&&<path d={`M${w*.19} 3L${w*.5} ${h*.76}L${w*.81} 3`} fill="none" stroke="#fff0b8" strokeOpacity=".42" strokeWidth="1"/>}
        </g>;
      })}
      {BULBS.map((t,i)=>{
        const x=t*800,y=yAt(t),len=i%2?5:11,base=y+len;
        return <g key={`bulb-${i}`} className={`bulb-photo${bulbsOn?' bulb-photo-on':''}`} style={{'--bulb-delay':`${item.id*120+i*150}ms`} as CSSProperties}>
          <path d={`M${x} ${y}v${len}`} stroke="#8c7444" strokeWidth="1.25"/>
          <rect x={x-4} y={base} width="8" height="6" rx="1.4" fill="#28231a" stroke="#c6a65f" strokeWidth=".85"/>
          <path d={`M${x-2.5} ${base+1.5}h5M${x-2.5} ${base+3.5}h5`} stroke="#ddc17d" strokeWidth=".55" opacity=".75"/>
          <ellipse className="bulb-warm-halo" cx={x} cy={base+18} rx="19" ry="24" fill={`url(#glow-${item.id})`}/>
          <path className="bulb-glass" d={`M${x} ${base+6} C${x-7} ${base+6} ${x-9} ${base+12} ${x-8} ${base+17} Q${x-7} ${base+21} ${x-3.2} ${base+24} V${base+28} H${x+3.2} V${base+24} Q${x+8} ${base+21} ${x+8} ${base+16} C${x+8} ${base+10} ${x+4} ${base+6} ${x} ${base+6}Z`} />
          <path d={`M${x} ${base+16}v7m-2.5-5.5L${x} ${base+16}l2.5 1.5m-4 8h8`} fill="none" stroke="#fff3cb" strokeWidth="1.05" strokeLinecap="round"/>
          <path d={`M${x-4} ${base+11}q1.2-3 2.8-3`} fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1" strokeLinecap="round"/>
        </g>;
      })}
    </g>
  </svg>;
}

export function DecorativeStrings({visible,bulbsOn}:{visible:boolean;bulbsOn:boolean}){
  return <div className={`birthday-decorations${visible?' birthday-decorations-visible':''}`} aria-hidden="true">
    {GARLANDS.map(item=><div key={item.id} className={`garland-entry garland-${item.side}`} style={{top:item.top,'--garland-delay':`${item.delay}s`} as CSSProperties}><GarlandArt item={item} bulbsOn={bulbsOn}/></div>)}
  </div>;
}
