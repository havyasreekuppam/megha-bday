import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

type Tone='black'|'gold';
type Balloon={id:number;tone:Tone;x:number;width:number;depth:'back'|'front';delay:number;duration:number;drift:number;angle:number;turn:number;height:number};
type Cluster={id:number;tone:Tone;x:string;top:number;width:number;depth:'back'|'front'};
const ASSETS:Record<Tone,string>={black:'/assets/images/birthday/balloons/balloon-black.png',gold:'/assets/images/birthday/balloons/balloon-gold.png'};
const HEIGHT_RATIO:Record<Tone,number>={black:1.98,gold:2.512};

function clustersFor(mobile:boolean):Cluster[]{
  const specs:Omit<Cluster,'id'>[]=mobile?[
    {x:'1%',top:1,width:84,tone:'black',depth:'back'},
    {x:'13%',top:7,width:66,tone:'gold',depth:'front'},
    {x:'24%',top:2,width:60,tone:'black',depth:'back'},
    {x:'calc(100% - 86px)',top:1,width:86,tone:'black',depth:'back'},
    {x:'calc(100% - 153px)',top:9,width:66,tone:'gold',depth:'front'},
    {x:'calc(100% - 214px)',top:3,width:60,tone:'black',depth:'back'},
  ]:[
    {x:'1%',top:1,width:132,tone:'black',depth:'back'},
    {x:'9%',top:9,width:105,tone:'black',depth:'front'},
    {x:'19%',top:2,width:92,tone:'gold',depth:'front'},
    {x:'26%',top:12,width:78,tone:'black',depth:'back'},
    {x:'calc(100% - 136px)',top:1,width:136,tone:'black',depth:'back'},
    {x:'calc(100% - 242px)',top:8,width:108,tone:'black',depth:'front'},
    {x:'calc(100% - 331px)',top:2,width:94,tone:'gold',depth:'front'},
    {x:'calc(100% - 399px)',top:13,width:80,tone:'black',depth:'back'},
  ];
  return specs.map((item,id)=>({...item,id}));
}

function createBalloon(id:number,mobile:boolean):Balloon{
  const tone:Tone=Math.random()<.5?'black':'gold';
  const width=mobile?56+Math.random()*30:70+Math.random()*70;
  const height=width*HEIGHT_RATIO[tone];
  const x=Math.random()*Math.max(0,innerWidth-width);
  const leftRoom=x;
  const rightRoom=Math.max(0,innerWidth-width-x);
  const maxDrift=Math.min(mobile?48:88,Math.max(leftRoom,rightRoom));
  const driftSign=leftRoom===0?1:rightRoom===0?-1:Math.random()<.5?-1:1;
  const available=driftSign<0?leftRoom:rightRoom;
  const drift=driftSign*Math.random()*Math.min(maxDrift,available);
  const center=x+width/2;
  const depth=center>innerWidth*.3&&center<innerWidth*.7?'back':Math.random()<.52?'back':'front';
  return{id,tone,x,width,depth,delay:Math.random()*.35,duration:15+Math.random()*9,drift,angle:(Math.random()-.5)*5,turn:(Math.random()-.5)*5,height};
}

function BalloonImage({tone}:{tone:Tone}){
  return <img className="balloon-photo" src={ASSETS[tone]} alt="" draggable={false}/>
}

export function Balloons({active,clusterVisible}:{active:boolean;clusterVisible:boolean}){
  const [mobile,setMobile]=useState(()=>typeof window!=='undefined'&&innerWidth<=760);
  const [rising,setRising]=useState<Balloon[]>([]);
  const idRef=useRef(0);
  const clusters=useMemo(()=>clustersFor(mobile),[mobile]);
  useEffect(()=>{const update=()=>setMobile(innerWidth<=760);window.addEventListener('resize',update,{passive:true});return()=>window.removeEventListener('resize',update);},[]);
  useEffect(()=>{
    if(!active){setRising([]);return;}
    let timer=0;let cancelled=false;
    const initial=mobile?8:12;
    setRising(Array.from({length:initial},()=>createBalloon(idRef.current++,mobile)));
    const schedule=()=>{
      if(cancelled)return;
      timer=window.setTimeout(()=>{
        const balloon=createBalloon(idRef.current++,mobile);
        setRising(current=>[...current,balloon]);
        schedule();
      },mobile?1400+Math.random()*1000:850+Math.random()*850);
    };
    schedule();
    return()=>{cancelled=true;window.clearTimeout(timer);};
  },[active,mobile]);
  if(!clusterVisible&&!active)return null;

  const render=(tone:Tone,width:number,id:string,x:string,top?:string,depth:'back'|'front'='front',balloon?:Balloon)=><div
    key={id}
    className={`photo-balloon ${depth}${balloon?' rising-balloon':' cluster-balloon'}`}
    style={{left:x,top:top===undefined?undefined:`${top}%`,bottom:balloon?`-${balloon.height+24}px`:undefined,
      '--balloon-width':`${width}px`,'--balloon-angle':balloon?`${balloon.angle}deg`:`${(Number(id.split('-')[1])%3-1)*1.5}deg`,
      '--balloon-turn':balloon?`${balloon.turn}deg`:undefined,'--rise-duration':balloon?`${balloon.duration}s`:undefined,
      '--rise-delay':balloon?`${balloon.delay}s`:undefined,'--balloon-drift':balloon?`${balloon.drift}px`:undefined,
      '--balloon-height':balloon?`${balloon.height}px`:undefined} as CSSProperties & Record<string,string|number|undefined>}
    onAnimationEnd={balloon?()=>setRising(current=>current.filter(item=>item.id!==balloon.id)):undefined}
  ><BalloonImage tone={tone}/></div>;

  return <>
    <div className="birthday-balloons balloons-back" aria-hidden="true">
      {clusters.filter(item=>item.depth==='back').map(item=>render(item.tone,item.width,`cluster-${item.id}`,item.x,String(item.top),'back'))}
      {rising.filter(item=>item.depth==='back').map(item=>render(item.tone,item.width,`rise-${item.id}`,`${item.x}px`,undefined,'back',item))}
    </div>
    <div className="birthday-balloons balloons-front" aria-hidden="true">
      {clusters.filter(item=>item.depth==='front').map(item=>render(item.tone,item.width,`cluster-${item.id}`,item.x,String(item.top),'front'))}
      {rising.filter(item=>item.depth==='front').map(item=>render(item.tone,item.width,`rise-${item.id}`,`${item.x}px`,undefined,'front',item))}
    </div>
  </>;
}
