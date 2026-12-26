(()=>{
const load=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
const assets=Promise.all(['day.webp','night.webp','still.png'].map(f=>load('/sea/'+f)));
const FS=`precision highp float;
uniform sampler2D D,N,S,T;uniform vec2 R;uniform float t;uniform vec3 K;uniform float E;
const float A=.5639;
float fold(float x){ // endless sides: repeat only person-free strips of sea
 if(x<.09){float m=mod(.09-x,.48);return .09+(m>.24?.48-m:m);}
 if(x>.88){float m=mod(x-.88,.42);return .88-(m>.21?.42-m:m);}
 return x;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R;
 float asp=R.x/R.y;
 vec2 uv=vec2((p.x-.5)*asp/A+.5,p.y);
 float r=texture2D(T,p).r;           // brush trail
 float h=mix(.3975,.4145,smoothstep(.2,.6,r));
 float d=max(uv.y-h,0.);
 float still=texture2D(S,vec2(fold(uv.x),uv.y)).r;
 float water=smoothstep(0.,.03,d)*(1.-still);
 float z=1./(d+.045);               // perspective: tighter waves far away
 float w1=sin(z*7.+uv.x*9.*z*.25+t*1.6);
 float w2=sin(z*11.-uv.x*17.*z*.2+t*2.3+1.7);
 vec2 o=vec2(w2*.006,(w1+w2*.6)*.0045)*water*(.25+d*1.6);
 vec2 q=(p-K.xy)*vec2(asp,1.);float l=length(q);   // ripple from the tap
 o+=normalize(q+1e-5)*sin(l*70.-K.z*14.)*.012*exp(-K.z*1.8)*smoothstep(K.z*.6+.05,0.,l)*water;
 vec2 s=vec2(fold(uv.x+o.x),clamp(uv.y+o.y,0.,1.));
 float ly=mix(-.08,1.08,E);           // intro: scan line, robot -> photo
 float k=max(smoothstep(.12,.55,r),smoothstep(-.035,.035,p.y-ly));
 vec3 c=mix(texture2D(D,s).rgb,texture2D(N,s).rgb,k);
 float ext=smoothstep(0.,.14,max(.04-uv.x,uv.x-.93))*smoothstep(.77,.86,uv.y);
 vec2 s2=vec2(s.x,.78-(uv.y-.78)*.6+o.y);
 c=mix(c,mix(texture2D(D,s2).rgb,texture2D(N,s2).rgb,k)*(1.-.35*(uv.y-.77)*3.),ext);
 c+=mix(vec3(.55,.75,.7),vec3(.6,.3,1.),k)*pow(max(w1*w2,0.),6.)*water*.13;
 c+=vec3(.6,.35,1.)*smoothstep(.0,.25,k)*smoothstep(.5,.25,k)*.35;
 c+=vec3(.65,.4,1.)*exp(-pow((p.y-ly)*45.,2.))*step(.001,E)*step(E,.999);
 gl_FragColor=vec4(c,1.);}`;
async function mount(hero){
 if(hero.dataset.sea)return;hero.dataset.sea=1;
 const cv=document.createElement('canvas');cv.className='sea';cv.setAttribute('aria-hidden','true');
 const gl=cv.getContext('webgl',{antialias:false});if(!gl)return;
 let imgs;try{imgs=await assets}catch(e){return}
 const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pg=gl.createProgram();
 gl.attachShader(pg,sh(35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
 gl.attachShader(pg,sh(35632,FS));gl.linkProgram(pg);
 if(!gl.getProgramParameter(pg,35714))return;
 gl.useProgram(pg);
 gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
 const trail=document.createElement('canvas'),g=trail.getContext('2d');trail.width=trail.height=256;
 const tex=(unit,img)=>{gl.activeTexture(33984+unit);const x=gl.createTexture();gl.bindTexture(3553,x);
  for(const[a,b]of[[10242,33071],[10243,33071],[10241,9729],[10240,9729]])gl.texParameteri(3553,a,b);
  gl.texImage2D(3553,0,6408,6408,5121,img)};
 imgs.forEach((im,i)=>tex(i,im));g.fillRect(0,0,256,256);tex(3,trail);
 ['D','N','S','T'].forEach((n,i)=>gl.uniform1i(gl.getUniformLocation(pg,n),i));
 const U=n=>gl.getUniformLocation(pg,n),uR=U('R'),ut=U('t'),uK=U('K'),uE=U('E');let shown=0;
 hero.prepend(cv);hero.classList.add('has-sea');
 let used=0,drawn=false,tap=[.5,.5,-99],last=null,seen=true,prev=0;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function move(e){
  const b=hero.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  if(x<0||x>1||y<0||y>1){last=null;return}
  const down=e.type==='pointerdown';if(down){tap=[x,y,performance.now()/1000];last=null}
  const P=[x*256,y*256],F=last||P,rad=(down?.17:.11)*b.height,n=Math.max(1,Math.ceil(Math.hypot(P[0]-F[0],P[1]-F[1])/6));
  for(let i=1;i<=n;i++){g.save();g.translate(F[0]+(P[0]-F[0])*i/n,F[1]+(P[1]-F[1])*i/n);
   g.scale(rad*256/b.width,rad*256/b.height);
   const c=g.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,'rgba(255,255,255,.7)');c.addColorStop(1,'rgba(255,255,255,0)');
   g.fillStyle=c;g.fillRect(-1,-1,2,2);g.restore()}
  last=P;used=performance.now()}
 addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',move,{passive:true});
 addEventListener('pointerup',()=>last=null);
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);
 (function frame(ms){
  if(!cv.isConnected){removeEventListener('pointermove',move);removeEventListener('pointerdown',move);return}
  requestAnimationFrame(frame);if(!seen){prev=ms;return}
  if(ms-prev<32)return;if((document.documentElement.dataset.intro==='play')&&ms>0&&cv.width>300){prev=ms;return}
  if(ms-prev<32||(drawn&&(document.documentElement.dataset.intro==='play')))return;drawn=true;
  const real=(ms-prev)/1000||0,dt=Math.min(real,.05);prev=ms;
  const dpr=Math.min(devicePixelRatio||1,1),W=cv.clientWidth*dpr|0,H=cv.clientHeight*dpr|0;
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
  g.fillStyle=`rgba(0,0,0,${Math.min(1,dt*1.3)})`;g.fillRect(0,0,256,256);
  g.fillStyle='rgba(0,0,0,.008)';g.fillRect(0,0,256,256);
  if(performance.now()-used<5000){gl.activeTexture(33987);gl.texImage2D(3553,0,6408,6408,5121,trail);}
  if(document.documentElement.dataset.intro!=='play')shown+=Math.min(real,.5);
  const x=still?1:Math.min(1,Math.max(0,(shown-1)/2.4));gl.uniform1f(uE,x*x*(3-2*x));
  gl.uniform2f(uR,W,H);gl.uniform1f(ut,still?0:ms/1000%600);
  gl.uniform3f(uK,tap[0],tap[1],still?99:performance.now()/1000-tap[2]);
  gl.drawArrays(4,0,3)
 })(0)
}
const scan=()=>document.querySelectorAll('section[data-hero]').forEach(mount);
addEventListener('load',()=>setTimeout(()=>{scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})},50));
})();
