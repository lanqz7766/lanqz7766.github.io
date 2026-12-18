(async function() {
  const el=document.getElementById('cloud'), ctx=el.getContext('2d'), holder=el.parentNode;
  const items=[...document.querySelectorAll('.research-item')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const ink='#143d68',blue='#226299',mist='#619cc6',teal='#007f87',aqua='#00aec0';
  const palettes=[
    [ink,blue,mist,teal,aqua],
    ['#125a69','#198fa3','#16497c'],
    [ink,blue,mist,teal,aqua,"#fbffff"],
    [ink,blue,mist,teal,aqua]
  ];
  // Keep the compact research list usable when opened offline or without the mesh.
  let mesh;
  try {
    if (!ctx || location.protocol === 'file:') throw new Error('Canvas or HTTP unavailable');
    const response=await fetch('assets/research/cortex.bin');
    if (!response.ok) throw new Error('Cortex data unavailable');
    mesh=new Int8Array(await response.arrayBuffer());
    if (mesh.length!==20484*7) throw new Error('Unexpected cortex data');
  } catch {
    holder.hidden=true;
    holder.parentElement.classList.add('text-only');
    return;
  }
  const N=mesh.length/7, {sin,cos,abs,max,min}=Math;
  const clamp=x=>max(0,min(1,x));
  let seed=48;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const xyz=()=>new Float32Array(N*3), shape=[xyz(),xyz(),xyz(),xyz()], src=xyz(), now=xyz(), jitter=xyz(), attr=new Float32Array(N*3);
  const scenes=researchScenes(N,rand);
  for(let i=0;i<N;i++){
    const k=3*i;
    jitter.set([rand()-.5,rand()-.5,rand()-.5],k);
    attr[i]=rand();
    shape[1].set([mesh[7*i]/120,mesh[7*i+1]/120,mesh[7*i+2]/120],k);
  }
  scenes.forEach((scene,i)=>{if(scene)shape[i]=scene.pos});
  let selectedAt=0,current=1,changed=-2000,prev=1,phase=0,angle=0,pitch=0,hoverX=0,hoverY=0,velX=0,velY=0,down=null;
  let visible=false,frameId=0,last=0,width=0,dpr=1,pending;
  now.set(shape[1]);src.set(now);
  const captions=['A robotic arm picks up and places a binary block','A wave of binary digits across the cortical surface','A singing bird, a waveform and its caption','A car reconstructed above a processor and its circuit traces'];
  const dots=items.map((row,n)=>{
    const heading=row.querySelector('h3'),label=heading.innerText;
    const btn=document.createElement('button');btn.textContent=label;heading.replaceChildren(btn);

    const dot=document.createElement('button');
    dot.setAttribute('aria-label',label);dot.title=label;
    document.querySelector('.switches').appendChild(dot);
    const choose=()=>{clearTimeout(pending);activate(n)};
    row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(pending);pending=setTimeout(choose,115)}});
    row.addEventListener('pointerleave',()=>clearTimeout(pending));
    row.addEventListener('focusin',choose);
    row.addEventListener('click',e=>{if(!e.target.closest('a'))choose()});
    dot.onclick=choose;return dot
  });
  function activate(n){
    if(n!==current){
      selectedAt=phase;prev=current;current=n;changed=performance.now();src.set(now);angle=0;pitch=0;
    }
    items.forEach((row,i)=>{row.classList.toggle('active',n===i);row.querySelector('button').setAttribute('aria-pressed',n===i);dots[i].setAttribute('aria-pressed',n===i)});
    el.setAttribute('aria-label',captions[n]+'. Drag or use arrow keys to rotate.');request()
  }
  function request(){if(!frameId&&visible&&!document.hidden)frameId=requestAnimationFrame(draw)}
  const depthBuffer=new Float32Array(192*192),cells=new Uint16Array(N);
  function draw(ms){
    frameId=0;if(!visible||document.hidden)return;
    const still=reduce.matches;
    if(!still&&ms-last<32){request();return}
    const dt=min(55,ms-last);last=ms;
    if(!still&&!down)phase+=dt*.001;
    velX+=(hoverX-velX)*.09;velY+=(hoverY-velY)*.09;
    const progress=still?1:clamp((ms-changed)/1040);
    const m=progress*progress*(3-2*progress);
    const startYaw=[.32,-.50,-.13,.59],startTilt=[-.24,-.49,-.045,-.37];
    const yaw=angle+(still?0:sin(phase*.52)*[.14,.24,.14,.19][current]+velX*.35)+lerpCamera(startYaw);
    const tilt=pitch+(still?0:.055*sin(phase*.85)+velY*.24)+lerpCamera(startTilt);
    function lerpCamera(v){return v[current]*m+v[prev]*(1-m)}
    const cy=cos(yaw),sy=sin(yaw),ct=cos(tilt),st=sin(tilt);
    const target=shape[current],pal=palettes[current],unit=width*lerpCamera([.487,.429,.462,.394]);
    ctx.setTransform(dpr,0,0,dpr,width*dpr*.5,width*dpr*(.48-.102*lerpCamera([0,0,0,1])));
    ctx.clearRect(-width,-width,2*width,2*width);
    const clock=phase-selectedAt;
    const band=.58*sin((still?-.18:clock)*.86),drift=(1-m)*m*2.6;
    const scene=scenes[current];
    const state=scene?.update?.(clock,still);
    const extra=clamp((m-.6)/.4);
    function project(x,y,z){
      const zz=cy*z-sy*x,scale=unit/(1-(ct*zz+st*y)*.13);
      return [(cy*x+sy*z)*scale,(ct*y-st*zz)*scale]
    }
    const art=decorations(ctx,project,unit,extra,still?1.6:clock);
    if(extra && current===3)art.processor();
    if(extra && current===0)art.pads(state);
    const scan=still?0:1.1*sin(clock*.88-1.85);
    // Hide the far side of solid objects while retaining fine features.
    if(scene){
      depthBuffer.fill(-2);
      for(let i=0;i<scene.box;i++){
        const x=target[3*i],y=target[3*i+1],z=target[3*i+2],zz=cy*z-sy*x;
        const depth=ct*zz+st*y,f=60/(1-depth*.13);
        const cell=(96+Math.round((cy*x+sy*z)*f))+192*(96+Math.round((ct*y-st*zz)*f));
        depthBuffer[cell]=max(depth,depthBuffer[cell]);cells[i]=cell;
      }
    }
    let old=-1;
    for(let i=0;i<N;i++){
      let k=3*i,j=attr[i];
      let x=target[k],y=target[k+1],z=target[k+2];
      if(m<1){
        const f=clamp(m+(j-.5)*drift*.56);
        x=src[k]+(x-src[k])*f+drift*jitter[k];
        y=src[k+1]+(y-src[k+1])*f+drift*jitter[k+1];
        z=src[k+2]+(z-src[k+2])*f+drift*jitter[k+2];
      }
      now[k]=x;now[k+1]=y;now[k+2]=z;
      const xx=cy*x+sy*z,zz=cy*z-sy*x,yy=ct*y-st*zz,depth=ct*zz+st*y;
      const factor=unit/(1-depth*.13);
      let intensity=clamp(.53+depth*.65),accent=0,col=0;
      if(current===1){
        const nx=mesh[7*i+3],ny=mesh[7*i+4],nz=mesh[7*i+5];
        const normal=((cy*nz-sy*nx)*ct+ny*st)/125;
        const ridge=clamp(.55-mesh[7*i+6]/120);
        intensity=clamp((depth+.26)*1.3)*(.22+.78*clamp(normal+.57))*(.18+1.16*ridge);
        accent=clamp(1-abs(xx-band+.17*yy)*9);
        col=(yy<-.18||xx>.34)?2:0;
        if(j<.004||accent>.55)col=1;
        if(extra && depth>.03 && intensity>.055)art.sample(xx*factor,yy*factor,depth,intensity,band);
      } else {
        col=scene.material[i];
      }
      let size,opacity;
      if(current===1){
        const sparse=j>.989;
        size=1.18*(.64+j*.64+intensity*.51+accent*.64+(sparse?1.45:0));
        opacity=.066+intensity*(.52+.43*j)+accent*.42+(sparse?.22:0);
      }else{
        size=scene.size[i]*(.89+j*.59+intensity*.28);
        opacity=scene.opacity[i]*(.59+.27*j+.29*intensity);
        if(i<scene.box){
          const q=cells[i],front=max(depthBuffer[q],depthBuffer[q+1],depthBuffer[q-1],depthBuffer[q-192],depthBuffer[q+192]);
          if(depth<front-(current===3?.135:.09))opacity*=1-.95*m*m;
        }
        if(current===0){
          if(i>=scene.box)opacity*=.62;
          if(col===2)opacity*=.87;
        }else if(current===2){
          if(i>=scene.box)opacity*=.73;
        }else if(i<scene.box){
          const gap=x-scan;
          if(col===1&&gap<0&&j>.19)opacity*=.055;
          if(abs(gap)<.041){col=4;size*=1.25;opacity*=1.4}
          if(zz<-.13)opacity*=.76;
          if(col===2)opacity*=.72;
        }
      }
      if(old!==col){ctx.fillStyle=pal[col];old=col}
      size*=min(1.08,width/345);
      ctx.globalAlpha=clamp(opacity*(1-drift*.9));
      ctx.fillRect(xx*factor-size*.5,yy*factor-size*.5,size,size)
    }
    ctx.globalAlpha=1;
    if(extra){
      if(current===0)art.bit(state);
      if(current===1)art.cortex();
      if(current===2)art.song(state);
    }
    if(!still)request();
  }
  new ResizeObserver(()=>{width=el.clientWidth;dpr=min(2,devicePixelRatio);el.width=el.height=Math.round(width*dpr);request()}).observe(el);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(el);
  document.addEventListener('visibilitychange',request);reduce.addEventListener('change',request);
  el.onpointerdown=e=>{down=[e.clientX,e.clientY,angle,pitch];el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(down){angle=down[2]+(e.clientX-down[0])*.012;pitch=down[3]-(e.clientY-down[1])*.012;request()}
    else{hoverX=e.offsetX/width-.5;hoverY=.5-e.offsetY/width}};
  el.onpointerleave=()=>{hoverX=hoverY=0};el.onlostpointercapture=()=>down=null;
  el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.22;pitch+=(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)*.22;request()}};
  activate(0);
})();
