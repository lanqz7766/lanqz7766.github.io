// Illustrations in normalized scene coordinates. Each sample carries its own
// material and animation coordinates, so all three scenes can use the cortex renderer.
function researchScenes(count, random) {
  const {sin,cos,abs,sqrt,min,max,PI}=Math, tau=PI*2;
  const lerp=(a,b,t)=>a+(b-a)*t;
  function scene(){
    const pos=new Float32Array(3*count), material=new Uint8Array(count);
    const size=new Float32Array(count), opacity=new Float32Array(count);
    let ix=0;
    function point(x,y,z,c,s=1,a=1){
      const i=ix++;
      pos.set([x,y,z],3*i);material[i]=c;size[i]=s;opacity[i]=a;
    }
    function line(n,a,b,col,s,alpha,w=0){
      for(let i=0;i<n;i++){
        const t=i/(n-1);
        point(...a.map((v,k)=>lerp(v,b[k],t)+w*(random()-.5)),col,s,alpha)
      }
    }
    return {pos,material,size,opacity,point,line,get length(){return ix}}
  }
  // Rigid link samples live in local coordinates. A two-link inverse
  // kinematics solve keeps the jaws vertical throughout a pick and place.
  function agent(){
    const body=scene(),{point,line}=body;
    const parts=[];
    function part(name){parts.push({name,start:body.length})}
    function drum(n,x,y,z,r,w,material,vertical=false){
      for(let i=0;i<n;i++){
        const a=random()*tau,cap=i<n*.42;
        const h=(cap?(i%2?.5:-.5):random()-.5)*w;
        const radius=r*(cap?sqrt(random()):1);
        const u=cos(a)*radius,v=sin(a)*radius;
        const dark=cap&&radius/r>.915;
        point(x+u,y+(vertical?h:v),z+(vertical?v:h),dark?0:material,dark?1.19:1.04,.91);
      }
    }
    function bar(n,x,y,z,w,h,d,col){
      for(let i=0;i<n;i++){
        const t=random()*(w*h+d*h+d*w);
        const a=random()-.5,b=random()-.5,side=i%2?.5:-.5;
        const front=t<w*h,top=!front&&t<w*h+d*w;
        point(x+w*(front||top?a:side),y+h*(top?side:b),z+d*(front?side:top?b:a),col,1.02,.94)
      }
    }
    function link(len,thick){
      for(let i=0;i<2710;i++){
        const t=random(),a=tau*random(),r=thick*(1-.27*t);
        const flat=v=>Math.sign(v)*sqrt(abs(v));
        const u=flat(sin(a)),v=flat(cos(a));
        const band=t>.74&&t<.78||t>.20&&t<.22;
        point(t*len,u*r,v*r*.86,band?3:abs(u)>.955?0:2,band?1.23:1,.86);
      }
      for(const s of [-1,1]){
        line(108,[.19*len,0,s*thick*.87],[.81*len,0,s*thick*.678],1,1.66,.95,.012);
        line(72,[.36*len,0,s*thick*.88],[.65*len,0,s*thick*.72],3,.84,1)
      }
    }
    function joint(r){
      drum(1140,0,0,0,r,r*1.86,0);
      for(const side of [-1,1]){
        drum(242,0,0,side*r*.955,r*.8,.026,2);
        drum(139,0,0,side*r*1.08,r*.49,.025,3);
        for(let k=0;k<84;k++){
          const a=tau*k/84;
          point(cos(a)*r*.66,sin(a)*r*.66,r*1.125*side,0,1.3);
        }
      }
    }
    part('base');
    drum(1230,0,.666,0,.319,.105,0,true);
    drum(700,0,.594,0,.294,.039,3,true);
    drum(964,0,.535,0,.255,.102,2,true);
    drum(510,0,.445,0,.175,.116,1,true);
    part('upper');link(.86,.132);
    part('lower');link(.91,.109);
    part('shoulder');joint(.177);
    part('elbow');joint(.15);
    part('hand');
    drum(630,0,0,0,.116,.25,0);
    drum(280,0,0,.132,.083,.023,3);
    drum(382,0,.117,0,.092,.074,1,true);
    drum(206,0,.171,0,.116,.038,3,true);
    bar(456,0,.21,0,.346,.056,.122,0);
    for(const side of [-1,1]){
      part(side===1?'right':'left');
      bar(234,side*.027,.025,0,.09,.051,.096,1);
      bar(387,side*.051,.118,0,.047,.195,.088,0);
      bar(150,side*.022,.203,0,.059,.048,.104,3)
    }
    part('block');
    const r=.111;
    while(body.length<count){
      const a=random()*2-1,b=random()*2-1,c=body.length%2?1:-1;
      const face=Math.floor(random()*3);
      const corner=max(abs(a),abs(b))>.86;
      point(...[[a,b,c],[b,c,a],[c,a,b]][face].map(v=>v*r),corner?3:4,corner?1.18:.92,corner?1:.55);
    }
    const local=body.pos.slice(),points=body.pos;
    function ramp(t){t=max(0,min(1,t));return t*t*(3-2*t)}
    function update(clock,still){
      const time=still?3:clock+2.25,t=time%6.8,reverse=Math.floor(time/6.8)%2;
      const moving=ramp((t-2.15)/2.1);
      const theta=lerp(-.27,.365,reverse?1-moving:moving);
      const height=.226*(1-ramp(t/.89))+.43*(ramp((t-1.32)/.96)-ramp((t-4.16)/.96))+.226*ramp((t-5.58)/.89);
      const held=t>=1.32&&t<=5.12;
      const grip=.112+.074*(1-ramp((t-.86)/.46)+ramp((t-5.12)/.46));
      const length=1.054,base=-.5,shoulder=.296;
      const wrist=.181-height,dy=wrist-shoulder,d=Math.hypot(length,dy);
      const alpha=Math.atan2(dy,length)-Math.acos((d*d+.86*.86-.91*.91)/(2*d*.86));
      const ex=.86*cos(alpha),ey=shoulder+.86*sin(alpha);
      const beta=Math.atan2(wrist-ey,length-ex);
      const poses={base:[0,0,0],upper:[0,shoulder,alpha],lower:[ex,ey,beta],
        shoulder:[0,shoulder,0],elbow:[ex,ey,0],hand:[length,wrist,0],
        left:[length-grip,wrist+.222,0],right:[length+grip,wrist+.222,0],
        block:[length,.609-(held?height:0),0]};
      const c=cos(theta),s=sin(theta);
      parts.forEach(({start,name},p)=>{
        const [x,y,rot]=poses[name],end=parts[p+1]?.start??count;
        const ca=cos(rot),sa=sin(rot);
        for(let i=start*3;i<end*3;i+=3){
          const u=x+ca*local[i]-sa*local[i+1];
          points[i]=base+u*c-local[i+2]*s;
          points[i+1]=y+sa*local[i]+ca*local[i+1];
          points[i+2]=u*s+local[i+2]*c;
        }
      })
      return {x:base+length*c,y:poses.block[1],z:length*s,c,s,held}
    }
    body.update=update;
    body.box=parts.at(-1).start;
    update(0,true);return body
  }
  // A coupe built from longitudinal sections. The sparse pass keeps the
  // silhouette, glass edges and rims, inside a fixed detection volume.
  function efficient(){
    const body=scene(),{point,line}=body;
    const sections=[
      // position, half width, belt line, top, half roof
      [-.91,.278,.049,.025,.226],[-.85,.36,.003,-.02,.281],
      [-.69,.406,-.042,-.066,.31],[-.48,.395,-.037,-.087,.302],
      [-.37,.385,-.032,-.104,.31],[-.121,.368,-.039,-.317,.268],
      [.003,.367,-.045,-.346,.275],[.229,.369,-.049,-.345,.27],
      [.33,.377,-.053,-.322,.26],[.57,.411,-.076,-.154,.31],
      [.75,.399,-.08,-.119,.325],[.885,.356,-.063,-.088,.29]
    ];
    function sample(x){
      let i=1;
      while(x>sections[i][0])i++;
      const a=sections[i-1],b=sections[i],t=(x-a[0])/(b[0]-a[0]);
      return a.map((v,k)=>lerp(v,b[k],t))
    }
    for(let i=0;i<10800;i++){
      const x=lerp(-.91,.885,random()),[,w,belt,top,roof]=sample(x);
      const side=random()<.5?-1:1,u=random(),v=random();
      if(i<4250){
        const k=i<3430?u:i<3880?1:.81;
        const glass=(x>-.353&&x<-.118)||(x>.35&&x<.57);
        point(x,top+.018*k*k,side*roof*k,k===1?0:glass?2:k===.81?3:1,k===1?1.35:1.12,glass?.63:.83)
      }else if(i<6850){
        const k=i<6020?u:i%2;
        const glass=x>-.341+.24*k&&x<.528-.225*k&&abs(x-.128)>.013&&k<.9&&k>.059;
        point(x,lerp(belt,top+.018,k),side*lerp(w,roof,k),k===0||k===1?0:glass?2:1,1.03,glass?.65:.93)
      }else{
        const k=i<9990?u:1,y=lerp(belt,.244,k);
        if(Math.hypot(abs(x)-.579,y-.194)<.168){i--;continue}
        const z=side*(w+.011*sin(k*PI)-.028*k);
        const seam=k===1||abs(x+.315)<.006||abs(x-.296)<.007;
        point(x,y,z,seam?0:1,seam?1.3:.97,seam?.97:.74)
      }
    }
    for(const side of [-1,1])for(const x of [-.579,.579]){
      for(let i=0;i<1420;i++){
        let a=random()*tau,r=lerp(.108,.158,random()),z=.405,col=0;
        if(i<500){r=i<260?.155:.108;z=lerp(.322,.408,random())}
        else if(i<980){r=i<748?.097:random()*.097;a=i<748?a:tau*(i%9)/9+r*2.85;col=3}
        else if(i<1040){r=.024;col=0}
        point(x+r*cos(a),.194+r*sin(a),side*z,col,1.25,.95)
      }
    }
    for(const end of [-1,1])for(let i=0;i<920;i++){
      const u=random(),v=2*random()-1;
      const grille=u>.39&&u<.84&&abs(v)<.78;
      const lamp=abs(v)>.54&&u<.26;
      point(end<0?-.911:.886,lerp(end<0?.033:-.076,.24,u),v*(end<0?.279:.357),lamp?4:grille?0:1,1.16,.92)
    }
    for(const side of [-1,1]){
      for(let i=0;i<165;i++){
        const a=tau*random(),b=tau*random();
        point(-.25+.051*cos(a),-.094+.024*sin(a)*cos(b),side*(.398+.053*sin(a)*sin(b)),0,1.04,.98)
      }
    }
    const box=body.length;
    for(const x of [-.974,.974])for(const z of [-.458,.458])for(const y of [-.394,.394]){
      for(const [dx,dy,dz] of [[-.128*Math.sign(x),0,0],[0,-.105*Math.sign(y),0],[0,0,-.115*Math.sign(z)]])
        line(23,[x,y,z],[x+dx,y+dy,z+dz],3,1.1,.86);
    }
    while(body.length<count)point(1.06*(2*random()-1),.358,.51*(2*random()-1),2,.85,.28);
    body.box=box;
    return body
  }
  // A single event seen, heard and described. The bill and waveform
  // share a short phrase envelope, sampled independently of frame rate.
  function multimodal(){
    const body=scene(),{point,line}=body;
    function ellipsoid(n,x,y,z,w,h,d,angle,paint){
      for(let i=0;i<n;i++){
        const a=random()*tau,b=random()*2-1,f=sqrt(1-b*b);
        const u=f*cos(a),v=f*sin(a);
        point(x+w*u*cos(angle)-h*v*sin(angle),y+w*u*sin(angle)+h*v*cos(angle),z+d*b,
          typeof paint==='function'?paint(u,v,b):paint,1.07,.89)
      }
    }
    function feather(n,x,y,z,dx,dy,dz,r,col){
      const len=Math.hypot(dx,dy);
      for(let i=0;i<n;i++){
        const u=random(),v=random()*2-1,w=r*v*sqrt(sin(PI*u));
        point(x+u*dx-dy*w/len,y+u*dy+dx*w/len,z+u*dz+r*(1-v*v)*.27,abs(v)<.1?0:col,1.07,.93)
      }
    }
    for(let j=-2;j<=2;j++)feather(325,-.26,.024,.038*j,-.591+abs(j)*.033,.276+j*.036,.015,.046,j===0?3:1);
    ellipsoid(4190,-.024,-.13,0,.468,.278,.251,-.557,(u,v)=>v<-.14?1:v>.21?2:3);
    ellipsoid(2760,.276,-.427,0,.247,.235,.22,-.18,(u,v)=>v<-.36?1:v<.048?0:v<.43?2:3);
    for(const sign of [-1,1]){
      for(let j=0;j<8;j++){
        const q=j/7;
        feather(352,.077+q*.026,-.281+q*.154,sign*.176,-.641+.351*q,.334+.103*q-.173*q*q,sign*(.066+.02*q),.043,j%3===0?3:1)
      }
      ellipsoid(621,-.044,-.158,.225*sign,.233,.122,.067,-.471,(u,v)=>u<-.51?2:v<.44?1:3);
      ellipsoid(206,.34,-.464,.21*sign,.051,.051,.015,0,2);
      ellipsoid(214,.34,-.464,.223*sign,.038,.038,.016,0,0);
      ellipsoid(39,.349,-.475,.241*sign,.01,.01,.003,0,5);
      const x=sign<0?-.24:.132;
      line(91,[x,.023,.084*sign],[x-.029,.245,.103*sign],0,1.3,1,.019);
      for(let j=-1;j<=1;j++)line(29,[x-.029,.245,.103*sign],[x+.054,.261,.10*sign+j*.056],0,1.06,1,.014)
    }
    const bill=body.length;
    for(const sign of [-1,1])for(let i=0;i<308;i++){
      const t=random();
      point(.471+.228*t,-.444-t*.068+sign*(.01+random()*.065*(1-t)),(random()-.5)*.104*(1-t),0,1.08,.95);
    }
    const endBill=body.length;
    const limb=x=>.252+.04*x-.17*x*x;
    for(let j=0;j<3;j++){
      const x=.43+.117*j,y=limb(x);
      feather(176,x,y,0,.134+.04*j,j===1?.078:-.153,.029,.037,3)
    }
    while(body.length<count){
      const x=random()*1.332-.484,r=.028-.014*x,t=random()*tau;
      point(x,limb(x)+r*cos(t),r*sin(t),x>.5?3:0,.95,.84)
    }
    const base=body.pos.slice();
    body.update=(clock,still)=>{
      const t=still?1.56:clock%3.9;
      const pulse=Math.exp(-(((t-.71)/.2)**2))+.9*Math.exp(-(((t-1.55)/.32)**2))+.83*Math.exp(-(((t-2.27)/.25)**2));
      const open=pulse*(.66+.34*cos(23*t));
      for(let i=bill;i<endBill;i++){
        const k=3*i;
        body.pos[k+1]=base[k+1]+(i<bill+308?-.65:1)*(base[k]-.471)*open*.172;
      }
      return {t,pulse}
    }
    body.box=endBill;
    return body
  }
  return [agent(),null,multimodal(),efficient()]
}
