const $=id=>document.getElementById(id)
function scenario(high){
 $('low').setAttribute('aria-pressed',!high);$('high').setAttribute('aria-pressed',high)
 $('value').style.width=$('num').textContent=high?'0%':'47.92%'
 $('caption').textContent=high?'At 0.757 manual checks per image, the selective policy relied entirely on seed history.':'At 0.08 manual checks per image, the selective policy used the camera for just under half of decisions.'
}
$('low').onclick=()=>scenario(false);$('high').onclick=()=>scenario(true);scenario(false)
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),{sin,cos,pow,PI}=Math
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let running=!reduced,t=0,px=0,py=0,spin=0,tilt=0,seed=343
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const points=[]
for(let i=0;i<24;i++){
 const f=i/24,a=i*2.39996,L=1-.65*f,phase=rand()*6
 for(let j=0;j<2000*L;j++){
 let u=rand(),v=rand()*2-1
 if(j%10===0)v=0
 if(j%9===0)v=Math.sign(v)
 if(j%11===0)u=(Math.floor(u*7)+Math.abs(v)*.53)/7.6
 let b=a+.19*u+.04*sin(6*u),w=v*.43*L*pow(sin(PI*u),.6)*(.55+u)
 let frill=(.05*sin(v*13+u*14+phase)+.022*sin(v*35-u*31))*u*u
 let r=L*(u*(1-.5*f)+frill+.03*cos(v*9)*u)
 let h=.11+(.24+f*.65)*sin(u*2.1)+.14*v*v*sin(PI*u)+frill*1.8-.34*u*u*L
 points.push([r*cos(b)-w*sin(b),r*sin(b)+w*cos(b),h-.27,Math.floor(f*5)+(j%10===0?2:0),rand()*5,rand()*6])
 }}
points.sort((a,b)=>a[3]-b[3])
const colors=['#102b1b','#21462a','#306632','#508726','#6d9c25','#93bc29','#bad93f']
function draw(){
 const W=canvas.width,H=canvas.height,S=W*.46
 c.clearRect(0,0,W,H)
 let k=Math.max(0,1-t/1.8)**3,scroll=Math.min(1,scrollY/innerHeight),A=t*.105+spin+scroll*1.6,B=.64+tilt+.13*sin(t*.53),ca=cos(A),sa=sin(A),cb=cos(B),sb=sin(B)
 c.strokeStyle='#173d2525';c.lineWidth=1
 for(let r of [.29,.57,.86]){c.beginPath();c.arc(W/2,H/2,S*r,0,7);c.stroke()}
 let last=-1
 for(const [x,y,z,color,p,q] of points){
 if(color!==last){c.fillStyle=colors[color];last=color}
 let X=x*ca-y*sa,Y=x*sa+y*ca,Z=z+.018*sin(t*1.4+X*7+Y*4)
 let spread=k+scroll**3*.58
 let size=W*(.0014+.0012*p/5)
 c.fillRect(W/2+S*(X+spread*p*cos(q)),H*.53+S*(Y*cb-Z*sb+spread*p*sin(q)),size,size)
 }}
function resize(){canvas.width=Math.min(1500,Math.ceil(canvas.clientWidth*2));canvas.height=Math.round(canvas.width/1.12);draw()}
let prev=0
function animate(now){if(!running)return
 if(now-prev>30){t+=Math.min(.06,(now-prev)/1000);prev=now;spin+=(px-spin)*.09;tilt+=(py-tilt)*.09;if(canvas.getBoundingClientRect().bottom>0)draw()}
 requestAnimationFrame(animate)}
canvas.onpointermove=e=>{let r=canvas.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*2;py=((e.clientY-r.top)/r.height-.5)*.85}
canvas.onpointerleave=()=>px=py=0
function motion(){ $('motion').textContent=running?'Pause motion':'Play motion';if(running)requestAnimationFrame(animate);else if(t<1.8){t=2;draw()}}
$('motion').onclick=()=>{running=!running;motion()};window.onresize=resize;resize();motion()
if(!reduced){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));document.querySelectorAll('h2,article,details').forEach(e=>io.observe(e))}
