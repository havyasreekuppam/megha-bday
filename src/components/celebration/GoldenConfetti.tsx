import { useEffect, useRef } from 'react';

type Piece={x:number;y:number;vx:number;vy:number;width:number;height:number;angle:number;spin:number;kind:'strip'|'circle'|'paper';color:string;alpha:number;depth:number};
const GOLD=['#fff0be','#f4d783','#dfb957','#c9953c','#edcf82','#b8802e'];

export function GoldenConfetti(){
  const backRef=useRef<HTMLCanvasElement>(null),frontRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvases=[backRef.current,frontRef.current].filter((item):item is HTMLCanvasElement=>Boolean(item));
    const contexts=canvases.map(canvas=>canvas.getContext('2d')).filter((ctx):ctx is CanvasRenderingContext2D=>Boolean(ctx));
    if(contexts.length!==2)return;
    const layers:Piece[][]=[[],[]];let width=0,height=0,frame=0,last=performance.now(),elapsed=0;const emission=[0,0];
    const randomPiece=():Piece=>{
      const roll=Math.random(),kind=roll<.19?'circle':roll<.59?'strip':'paper';
      const w=kind==='circle'?2+Math.random()*2:kind==='strip'?2+Math.random()*2:3+Math.random()*3;
      return{x:Math.random()*width,y:-10-Math.random()*Math.min(height*.24,260),vx:(Math.random()-.5)*34,vy:42+Math.random()*54,width:w,height:kind==='circle'?w:kind==='strip'?9+Math.random()*13:4+Math.random()*7,angle:Math.random()*Math.PI*2,spin:(Math.random()-.5)*5,kind,color:GOLD[Math.floor(Math.random()*GOLD.length)],alpha:.56+Math.random()*.42,depth:.72+Math.random()*.28};
    };
    const resize=()=>{
      width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);
      canvases.forEach((canvas,index)=>{canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=`${width}px`;canvas.style.height=`${height}px`;contexts[index].setTransform(dpr,0,0,dpr,0,0);});
    };
    resize();const mobile=width<=760;const initialCount=mobile?82:210;
    for(const layer of layers)for(let i=0;i<initialCount;i++){const p=randomPiece();p.y=-Math.random()*Math.min(height*.24,260);layer.push(p);}
    const drawPiece=(ctx:CanvasRenderingContext2D,p:Piece,layer:number)=>{
      ctx.save();ctx.globalAlpha=p.alpha*p.depth*(layer===0 ? .56 : 1);ctx.translate(p.x,p.y);ctx.rotate(p.angle);
      if(p.kind==='circle'){
        const light=ctx.createRadialGradient(-p.width*.2,-p.width*.3,0,0,0,p.width);light.addColorStop(0,'#fff8dd');light.addColorStop(.42,p.color);light.addColorStop(1,'#876022');ctx.fillStyle=light;ctx.beginPath();ctx.arc(0,0,p.width/2,0,Math.PI*2);ctx.fill();
      }else{
        const metal=ctx.createLinearGradient(-p.width/2,0,p.width/2,0);metal.addColorStop(0,'#916328');metal.addColorStop(.25,p.color);metal.addColorStop(.49,'#fff3ca');metal.addColorStop(.69,p.color);metal.addColorStop(1,'#996a28');ctx.fillStyle=metal;ctx.fillRect(-p.width/2,-p.height/2,p.width,p.height);
      }
      ctx.restore();
    };
    const animate=(now:number)=>{
      const dt=Math.min((now-last)/1000,.05);last=now;elapsed+=dt;
      contexts.forEach(ctx=>ctx.clearRect(0,0,width,height));
      if(elapsed<7.5){const rate=(mobile?6:15)*Math.max(0,1-elapsed/7.5);for(let i=0;i<2;i++){emission[i]+=dt*rate;while(emission[i]>=1){layers[i].push(randomPiece());emission[i]-=1;}}}
      let remaining=0;
      layers.forEach((layer,index)=>{
        for(let i=layer.length-1;i>=0;i--){const p=layer[i];p.vy=Math.min(118,p.vy+19*dt);p.x+=p.vx*dt+Math.sin(elapsed*1.4+p.angle)*7*dt;p.y+=p.vy*dt;p.angle+=p.spin*dt;
          if(p.y>height+22||p.x<-30||p.x>width+30){layer.splice(i,1);continue;}remaining++;drawPiece(contexts[index],p,index);
        }
      });
      if(remaining||elapsed<7.5)frame=requestAnimationFrame(animate);
    };
    frame=requestAnimationFrame(animate);window.addEventListener('resize',resize,{passive:true});
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);contexts.forEach(ctx=>ctx.clearRect(0,0,width,height));};
  },[]);
  return <><canvas ref={backRef} className="birthday-confetti birthday-confetti-back" aria-hidden="true"/><canvas ref={frontRef} className="birthday-confetti birthday-confetti-front" aria-hidden="true"/></>;
}
