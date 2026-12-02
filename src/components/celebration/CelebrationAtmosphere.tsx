import { useEffect, useRef } from 'react';

type Particle = { x:number;y:number;size:number;speed:number;drift:number;alpha:number;phase:number;front:boolean };

export function CelebrationAtmosphere({ ambient }: { ambient:boolean }) {
  const backgroundRef=useRef<HTMLCanvasElement>(null);
  const foregroundRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const bg=backgroundRef.current?.getContext('2d'),fg=foregroundRef.current?.getContext('2d');
    if(!bg||!fg)return;
    const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
    const particles:Particle[]=[];let width=0,height=0,frame=0,lastFrame=performance.now();
    const resize=()=>{
      width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);
      for(const canvas of [backgroundRef.current!,foregroundRef.current!]){canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=`${width}px`;canvas.style.height=`${height}px`;canvas.getContext('2d')!.setTransform(dpr,0,0,dpr,0,0);}
      particles.length=0;const count=width<=760?46:78;
      for(let i=0;i<count;i++)particles.push({x:Math.random()*width,y:Math.random()*height,size:1+Math.random()*2,speed:8+Math.random()*17,drift:(Math.random()-.5)*14,alpha:.28+Math.random()*.52,phase:Math.random()*Math.PI*2,front:Math.random()<.24});
    };
    const render=(ctx:CanvasRenderingContext2D,front:boolean,time:number,dt:number)=>{
      ctx.clearRect(0,0,width,height);if(!ambient)return;
      for(const p of particles){if(p.front!==front)continue;if(!reduceMotion){p.y-=p.speed*dt;p.x+=p.drift*dt+Math.sin(time*.0004+p.phase)*.18;if(p.y<-4){p.y=height+4;p.x=Math.random()*width;}if(p.x<-4)p.x=width+4;if(p.x>width+4)p.x=-4;}
        ctx.globalAlpha=p.alpha*(reduceMotion?.98:.68+.32*(.5+.5*Math.sin(time*.0017+p.phase)));ctx.fillStyle=p.alpha>.65?'#f3f5f6':'#c4cbd0';ctx.fillRect(p.x,p.y,p.size,p.size);
      }ctx.globalAlpha=1;
    };
    const draw=(now:number)=>{const dt=Math.min((now-lastFrame)/1000,.05);lastFrame=now;render(bg,false,now,dt);render(fg,true,now,dt);if(!reduceMotion)frame=requestAnimationFrame(draw);};
    resize();frame=requestAnimationFrame(draw);addEventListener('resize',resize,{passive:true});
    return()=>{cancelAnimationFrame(frame);removeEventListener('resize',resize);};
  },[ambient]);
  return <>
    <svg className="celebration-smoke-filter" aria-hidden="true" focusable="false"><filter id="birthday-smoke-noise" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.045" numOctaves="3" seed="8" result="noise"/><feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.72 0 0 0 0 0.74 0 0 0 0 0.77 .34 .34 .34 0 0" result="clouds"/><feDisplacementMap in="clouds" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" result="wisps"/><feGaussianBlur in="wisps" stdDeviation="10"/></filter></svg>
    <div className={'celebration-smoke'+(ambient?' smoke-visible':'')} aria-hidden="true"><i/><i/></div>
    <canvas ref={backgroundRef} className="celebration-particles celebration-particles-back" aria-hidden="true"/>
    <canvas ref={foregroundRef} className="celebration-particles celebration-particles-front" aria-hidden="true"/>
  </>;
}
