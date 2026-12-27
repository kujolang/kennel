import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d");
const proof = readFileSync("proof.txt","utf8").trim().split("\n").slice(2),
  hero = await loadImage("hero.webp");
const ink = "#090909",
  white = "#fff";
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 1 - (1 - clamp(x)) ** 4;
function box(x, y, w, h, color = ink) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function text(v, x, y, size, color = ink, align = "left") {
  c.font = size + 'px "Departure Mono"';
  c.textAlign = align;
  c.fillStyle = color;
  c.fillText(String(v), x, y);
}
function badge(v, x, y, size = 38) {
  c.font = size + 'px "Departure Mono"';
  box(x, y, c.measureText(v).width + 40, size + 30);
  text(v, x + 20, y + size + 8, size, white);
}
function dash(x, y, w) {
  for (let j = 0; j < w - 10; j += 24) box(x + j, y, 12, 3);
}
function code(x, y, w) {
  for (let i = 0; i < w - 9; i += 10) box(x + i, y, 2 + ((i * 7) % 9), 63);
}
function sheet(x, y, w, h) {
  box(x + 13, y + 13, w, h, ink);
  box(x, y, w, h, ink);
  box(x + 4, y + 4, w - 8, h - 8, white);
}
function title(t, last) {
  const p = ease(t / 0.84);
  c.save();
  c.beginPath();
  c.rect(1920 * (1 - p), 0, 1920, 1080);
  c.clip();
  c.drawImage(hero, 0, 0, 1920, 1080);
  c.restore();
  const g = c.createLinearGradient(665, 0, 1135, 0);
  g.addColorStop(0, white);
  g.addColorStop(1, "rgba(255,255,255,0)");
  box(0, 0, 1135, 1080, g);
  const y = 451 + 95 * (1 - ease(t / 0.55));
  if (last) logo(c, 112, y - 123, 130);
  else badge("KUJO  /  TOOLING", 110, 193, 33);
  text("Kennel", last ? 279 : 100, y, last ? 142 : 174);
  if (t > 0.25) {
    if (last) {
      badge("kennel.kujolang.ai", 110, 540, 44);
      text("BUILT WITH KUJO", 112, 746, 37);
    } else {
      text("Package manager", 110, 604, 69);
      badge("for Kujo.", 110, 664, 59);
    }
  }
}
const repos=proof.map(row=>{const [name,n]=row.split(' | ');return [name,parseInt(n)]})
function poly(points,color){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
 c.fillStyle=color;c.fill();c.strokeStyle=ink;c.lineWidth=4;c.stroke()
}
function parcel(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 poly([[-155,-84],[0,-166],[155,-84],[0,0]],white)
 poly([[-155,-84],[0,0],[0,174],[-155,90]],ink)
 poly([[0,0],[155,-84],[155,90],[0,174]],white)
 poly([[-95,-116],[-60,-135],[95,-51],[60,-32]],ink)
 poly([[60,-32],[95,-51],[95,13],[60,32]],ink)
 c.transform(1,.54,0,1,-133,-30)
 for(let i=0;i<11;i++)box(9*i,22,i%3===0?7:3,58,white)
 c.restore()
}
function heading(a,b){
 text(a,112,113,36);text(b,1808,113,36,ink,'right');box(112,147,1696,4)
}
function intro(t){
  const x=360+600*ease((t-.98)/.83)+600*ease((t-1.97)/.86)
  text('Install once.',960,222,147,ink,'center')
  if(t>1.05){c.save();c.globalAlpha=ease((t-1.05)/.48);text('Use it in every repo.',960,355,84,ink,'center');c.restore()}
  const lift=Math.sin(Math.PI*clamp((t-.98)/.83))+Math.sin(Math.PI*clamp((t-1.97)/.86))
  parcel(x,589-42*lift,.74*ease(t/.5))
  box(360,761,1200,6,'#ccc');box(360,761,x-360,6)
  repos.forEach(([name],i)=>{
    const at=360+600*i,on=x>=at-2
    box(at-16,748,32,32,on?ink:'#ccc')
    text('./'+name,at,867,53,on?ink:'#777','center')
  })
}
function install(t){
 heading('KENNEL  /  GLOBAL TOOLS','01  /  INSTALL')
 const cmd='kennel tool install changebucket',n=Math.floor(clamp(t/1.36)*cmd.length)
 text('$ '+cmd.slice(0,n),109,463,76)
 if(n<cmd.length)box(111+(n+2)*45.6,395,31,78)
 if(t>1.44){
   c.save();c.globalAlpha=ease((t-1.44)/.4)
   badge('Installed',112,604,58);text('changebucket 1.1.1',535,671,64)
   c.restore()
 }
}
const frames=new Map()
async function route(t){
 heading('KENNEL  /  GLOBAL TOOLS','02  /  RUN')
 text('$ changebucket',960,341,94,ink,'center')
 const n=Math.min(95,Math.floor(t*24))
 if(!frames.has(n))frames.set(n,await loadImage('frames/'+n+'.png'))
 c.drawImage(frames.get(n),0,403)
 const count=[3.32,5.17,6.62]
 repos.forEach(([name,num],i)=>{
  const x=360+600*i,active=t>=[0,1.2,2.3][i]
  text('./'+name,x,724,70,active?ink:'#888','center')
  const p=ease((t-count[i])/.42)
  if(p){c.save();c.globalAlpha=p;box(x-248,785+48*(1-p),496,101)
    text(num+' file'+(num===1?'':'s')+' changed',x,852+48*(1-p),47,white,'center');c.restore()}
 })
}
function check(t){
 heading('BYTE COMPARISON','03  /  BEFORE & AFTER')
 text('0',88,657,448)
 text('project files',108,783,56)
 text('modified by Kennel',108,858,45)
 text('kennel.toml',1124,345,42,ink,'center')
 text('kennel.lock',1572,345,42,ink,'center')
 repos.forEach(([name],i)=>{
  const y=388+150*i
  box(690,y,1116,3)
  text(name,699,y+95,51)
  for(let j=0;j<2;j++){
    const p=ease((t-.45-j*1.27-i*.28)/.38)
    if(!p)continue
    c.save();c.globalAlpha=p
    const x=1124+j*448
    box(x-173,y+32,346*p,85)
    if(p>.85)text('identical',x,y+91,46,white,'center')
    c.restore()
  }
 })
 box(690,838,1116,3)
}
function takeaway(t){
 parcel(449,526,1.53*ease(t/.52))
 text('Your tools.',851,453,121)
 if(t>.4)badge('Every repo.',855,543,112)
}
const cuts=[3.98,7.37,11.35,19.74,24.43,27.18]
async function draw(t){
 box(0,0,1920,1080,white)
 const i=cuts.filter(x=>x<=t).length,u=t-(cuts[i-1]||0)
 if(!i)intro(u)
 else if(i===1||i===6)title(u,i===6)
 else if(i===2)install(u)
 else if(i===3)await route(u)
 else if(i===4)check(u)
 else takeaway(u)
 for(const cut of cuts){
   const p=(t-cut+.16)/.32
   if(p>0&&p<1) {
    c.save();c.translate(-2400+4610*p,0);c.transform(1,0,-.23,1,0,0);box(0,0,2400,1080);c.restore()
   }
 }
}
if(process.argv.includes('preview')){
 for(const t of [3,6,10,13,19,23,26,29]){
  await draw(t);writeFileSync('preview'+String(t).padStart(2,'0')+'.png',canvas.toBuffer('image/png'))
 }
}else for(let i=0;i<720;i++){
 await draw(i/24)
 if(!process.stdout.write(canvas.data()))await once(process.stdout,'drain')
}
