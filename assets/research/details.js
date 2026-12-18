function decorations(ctx,project,U,fade,time){
  const ink='#143d68',teal='#007f87',aqua='#00aec0',blue='#226299';
  const {sin,cos,abs,PI}=Math;
  const tau=2*PI;
  function line(points,c,w=.006,fill=null){
    ctx.beginPath();
    for(const p of points)ctx.lineTo(...project(...p));
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
    if(c){ctx.strokeStyle=c;ctx.lineWidth=w*U;ctx.stroke()}
  }
  function ring(x,y,z,r,c,w){
    const a=[];
    for(let j=0;j<=72;j++)a.push([x+r*cos(tau*j/72),y,z+r*sin(tau*j/72)]);
    line(a,c,w)
  }
  function digit(x,y,n,size,color,alpha=1){
    ctx.globalAlpha=fade*alpha;
    ctx.font='600 '+size+'px ui-monospace, Menlo, monospace';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
    ctx.fillText(n?'1':'0',x,y)
  }
  function pads(a){
    ctx.save();ctx.globalAlpha=fade;
    ring(-.50,.726,0,.34,'#629aba9c',.005);
    for(const theta of [-.27,.365]){
      const x=1.054*cos(theta)-.5,z=1.054*sin(theta);
      const here=abs(a.z-z)<.09;
      for(const y of [.726,.757])ring(x,y,z,.207,here?teal:'#99b6c7',.006);
      ring(x,.726,z,.183,'#86c7d4',.005);
      for(let j=0;j<20;j++){
        const angle=j/20*tau;
        const pos=r=>[x+r*cos(angle),.726,z+r*sin(angle)];
        line([pos(.15),pos(.174)],here?aqua:'#92bbcf',.007);
      }
    }
    ctx.restore()
  }
  function bit(a){
    ctx.save();
    const pt=(i,j,k)=>[a.x+a.c*i-a.s*k,a.y+j,a.z+a.s*i+a.c*k];
    const r=.112;
    ctx.globalAlpha=fade;
    for (const s of [-r,r]){
      line([pt(s,-r,-r),pt(s,r,-r),pt(s,r,r),pt(s,-r,r),pt(s,-r,-r)],teal,.006);
      for(const j of [-r,r])line([pt(-r,s,j),pt(r,s,j)],teal,.006)
    }
    const front=pt(0,0,r),back=pt(0,0,-r);
    const [x,y]=project(...front);
    const [xx,yy]=project(...back);
    const dx=project(...pt(.11,0,r))[0]-project(...pt(-.11,0,r))[0];
    if(abs(dx)>U*.10){
      const face=dx>0?r:-r;
      line([pt(-r,-r,face),pt(r,-r,face),pt(r,r,face),pt(-r,r,face)],teal,.005,'#e4faf8d9');
      digit(dx>0?x:xx,dx>0?y:yy,a.held,U*.137,ink)
    }
    ctx.restore()
  }
  // Collect only the foremost visible layer in each cell of a moving scan.
  const cells=new Map();
  function sample(x,y,depth,strength,band){
    const gap=abs(x/U-band+.17*y/U +.064*sin(y/U*8+depth*4)+.109*depth);
    if(gap>.276)return;
    const ix=Math.round(x/(U*.051)),iy=Math.round(y/(U*.071)),key=ix+iy*64;
    if(depth>(cells.get(key)?.depth??-1))cells.set(key,{ix,iy,depth,strength,gap})
  }
  function cortex(){
    ctx.save();
    for(const [key,{ix,iy,depth,strength,gap}] of cells){
      const n=sin(key*89.3+Math.floor(time*2)*1.27);
      if(strength<.092||depth<.11||n<-.77||sin(key*73)<gap*4.4-.96)continue;
      const alpha=Math.min(1,(.276-gap)*7)*Math.min(1,.57+depth*.67);
      const x=ix*U*.051,y=iy*U*.071+.012*U*sin(ix*.88+depth*1.3);
      ctx.globalAlpha=fade*alpha*.79;ctx.fillStyle='#fcfbf9';
      ctx.beginPath();ctx.ellipse(x,y,.024*U,.033*U,0,0,tau);ctx.fill();
      digit(x,y,n>.22,U*.061,n>.22?teal:ink,alpha)
    }
    ctx.restore()
  }
  function song({t,pulse}){
    ctx.save();ctx.globalAlpha=fade;
    for(let i=0;i<3;i++){
      ctx.strokeStyle=aqua;ctx.lineWidth=.008*U;
      ctx.globalAlpha=fade*(.15+pulse*.81)*(1-i*.17);
      ctx.beginPath();ctx.arc(...project(.677,-.5,0),U*(.058+.06*i+.018*pulse),-.98,.29);ctx.stroke()
    }
    // The caption and waveform are screen-aligned for legibility on rotation.
    const sweep=t/3.9;
    for(let i=0;i<79;i++){
      const p=i/78;
      const peak=(u,w)=>Math.exp(-(((p-u)/w)**2));
      const energy=peak(.18,.068)+.92*peak(.4,.097)+.84*peak(.58,.064)+.39*peak(.78,.073);
      const h=U*(.007+energy*(.035+.068*abs(sin(i*4.36)+.38*cos(i*6.02+time*2))));
      ctx.globalAlpha=fade*(.54+.46*energy);
      ctx.fillStyle=abs(p-sweep)<.10?teal:blue;
      ctx.fillRect((p-.5)*U*1.38,U*.548-h,U*.009,2*h)
    }
    ctx.globalAlpha=fade;
    ctx.font='italic 600 '+Math.max(15,U*.111)+'px Georgia,serif';
    ctx.textAlign='center';ctx.fillStyle=ink;
    ctx.fillText('“A bird sings.”',0,U*.825);
    ctx.restore()
  }
  function processor(){
    ctx.save();
    ctx.globalAlpha=fade;
    // A tilted package, its leads and board traces share the car's camera.
    const at=(x,z,h=0)=>[x,.903+z*.426-h*.904,z*.904+h*.426];
    const square=(r,h)=>[at(-r,-r,h),at(r,-r,h),at(r,r,h),at(-r,r,h)];
    const radius=.245;
    for(const sign of [-1,1])for(const heading of [0,1]){
      for(let i=-4;i<=4;i++){
        const u=.047*i;
        const wire=(s,t,h=0)=>heading?at(t,sign*s,h):at(sign*s,t,h);
        const v=.073*i,stop=.509+.06*cos(i*1.57);
        const start=.312+.026*(4-abs(i));
        const p=[wire(.244,u),wire(start,u),wire(start+abs(u-v),v),wire(stop,v)];
        line(p,'#498caa85',.0054);
        line([wire(.242,u,.02),wire(.293,u,.02),wire(.315,u)],blue,.014);
        const [x,y]=project(...p[3]);
        ctx.fillStyle=teal;
        ctx.globalAlpha=fade*.57;
        ctx.beginPath();ctx.arc(x,y,U*.009,0,tau);ctx.fill();
        ctx.globalAlpha=fade;
        if(i%2===0){
          const dist=(time*.65+i*.143+heading+sign*.18+5)%1;
          const s=dist*(stop-.26)+.26;
          const [a,b]=project(...wire(s,u+Math.sign(v-u)*Math.max(0,Math.min(abs(u-v),s-start))));
          ctx.fillStyle=aqua;ctx.fillRect(a-.009*U,b-.009*U,.018*U,.018*U)
        }
      }
    }
    const top=square(radius,.069),bottom=square(radius,0);
    line(bottom,ink,.008,'#193a5f');
    for(let i=0;i<4;i++){
      const next=(i+1)%4;
      line([bottom[i],bottom[next],top[next],top[i]],ink,.004,i%2?'#427ba0':'#285071')
    }
    line(top,ink,.008,'#e4eff4');
    line(square(.212,.07),blue,.005,'#d3e6ee');
    line(square(.159,.073),ink,.009,'#174770');
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      const tile=square(.022,.076).map(([x,y,z])=>[x+i*.055,y+.426*j*.055,z+.904*j*.055]);
      line(tile,null,0,sin(time*3+i*.8+j*.4)>.49?'#3fdae0':'#388bb0')
    }
    // Fine streams from the die to the vehicle underside.
    for(let k=-2;k<=2;k++){
      const u=k*.066;
      for(let j=0;j<14;j++){
        const t=(time*.51+j/14+.21*k+5)%1;
        const [x,y]=project(u*(1+2*t),.78-t*.44,-u*.46);
        ctx.globalAlpha=fade*.65*sin(PI*t);
        ctx.fillStyle=teal;
        if(k%2===0&&j%5===0)digit(x,y,(j+k)%2,U*.065,teal,.89*sin(PI*t))
        else ctx.fillRect(x,y,.009*U,.012*U)
      }
    }
    ctx.restore()
  }

  return {processor,bit,pads,sample,cortex,song}
}
