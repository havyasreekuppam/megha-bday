import { useEffect, useRef } from 'react';

/** A quiet edge-only echo of the reference's scattered metallic flecks. */
export function GoldDust({ visible }: { visible: boolean }) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas?.getContext('2d'); if(!canvas||!ctx)return;
    let width=0,height=0,frame=0;
    const specks:Array<{x:number;y:number;r:number;a:number;phase:number}> = [];
    const resize=()=>{
      width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);
      canvas.width=width*dpr;canvas.height=height*dpr;canvas.style.width=`${width}px`;canvas.style.height=`${height}px`;ctx.setTransform(dpr,0,0,dpr,0,0);
      specks.length=0;
      const n=width<760?48:100;
      for(let i=0;i<n;i++){
        const side=Math.random()<.5?'left':'right';
        specks.push({x:side==='left'?Math.random()*width*.21:width*(.79+Math.random()*.21),y:Math.random()*height*.42,r:.45+Math.random()*1.15,a:.18+Math.random()*.55,phase:Math.random()*Math.PI*2});
      }
    };
    const draw=(time:number)=>{
      ctx.clearRect(0,0,width,height);if(visible){
        for(const p of specks){const shimmer=.8+.2*Math.sin(time*.00045+p.phase);ctx.globalAlpha=p.a*shimmer;ctx.fillStyle=p.r>1.2?'#e9c774':'#d5ad5d';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}
      }
      frame=requestAnimationFrame(draw);
    };
    resize();window.addEventListener('resize',resize,{passive:true});frame=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);};
  },[visible]);
  return <canvas ref={ref} className={`birthday-gold-dust${visible?' gold-dust-visible':''}`} aria-hidden="true"/>;
}
