/* PREK-PROF01A — scoped contrast for opaque solid profile surfaces.
 * No storage writes, identity changes, document-wide regulator or chrome edits.
 */
(()=>{"use strict";
const root=document.querySelector("body[data-prek-prof01a] main#main.shell");
if(!root)return;
const palette=["#ffe45e","#62e4f5","#ffa3d8","#77e6b6","#c7b2ff","#ffb347"];
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
function parse(value){
 const m=/^rgba?\(\s*([\d.]+)[, ]+\s*([\d.]+)[, ]+\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/.exec(value);
 return m&&(+ (m[4]??1))===1?m.slice(1,4).map(Number):null;
}
function luminance(c){return c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0)}
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function ink(bg){if(distance(bg,rgb("#ffe45e"))<36)return "#000000";return ["#243038","#fffbea","#000000","#ffffff"].find(c=>ratio(rgb(c),bg)>=4.5)||"#000000"}
function distance(a,b){return Math.hypot(...a.map((v,i)=>v-b[i]))}
function surface(el){
 for(let n=el;n;n=n.parentElement){
  const cs=getComputedStyle(n);
  if(cs.backgroundImage!=="none")return null;
  const bg=parse(cs.backgroundColor);if(bg)return bg;
  if(n===document.body)break;
 }
 return null;
}
const controls=".pills .pill,.hero-actions>a,.hero-actions>button,.prek-menu .prek-tile,.prek-classes>a,.actions button,.actions a.button,.choice button,.prek-pop-close,.card a.button,.prek-picture-summary";
const labels="h1,h2,h3,h4,p,label,small,summary,li,a,button,span,strong,input:not([type=checkbox]):not([type=radio]),select,textarea,footer";
const protectedNode=el=>el.closest("#photoPreview,#handoffPicture,#prekStickerCanvas,#profileStudio,[hidden],svg");
function paint(el,property,value){if(el.style.getPropertyValue(property)!==value||el.style.getPropertyPriority(property)!=="important")el.style.setProperty(property,value,"important")}
const adjusted=new Map();
function refresh(){
 // Recompute from author colors, not from our previous correction.
 for(const [el,prior] of adjusted){
  for(const [prop,value,priority] of prior){if(value)el.style.setProperty(prop,value,priority);else el.style.removeProperty(prop)}
 }
 adjusted.clear();
 for(const el of root.querySelectorAll(controls)){
  if(protectedNode(el)||!el.getClientRects().length)continue;
  const bg=surface(el),parent=surface(el.parentElement);
  if(!bg||!parent||distance(bg,parent)>=36)continue;
  // Hue separation is independent of text contrast. Keep the approved pastel palette.
  const next=palette.map(rgb).filter(c=>distance(c,parent)>=65).sort((a,b)=>distance(a,bg)-distance(b,bg))[0];
  if(next){adjusted.set(el,["background-color","background-image"].map(prop=>[prop,el.style.getPropertyValue(prop),el.style.getPropertyPriority(prop)]));paint(el,"background-color","rgb("+next.join(", ")+")");paint(el,"background-image","none")}
 }
 for(const el of root.querySelectorAll(labels)){
  if(protectedNode(el)||!el.getClientRects().length||el.getAttribute("aria-hidden")==="true")continue;
  const bg=surface(el);if(!bg)continue;
  const color=ink(bg);paint(el,"color",color);paint(el,"-webkit-text-fill-color",color);
  paint(el,"text-shadow","none");paint(el,"-webkit-text-stroke-width","0px");
 }
}
let queued=false;
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}
const observer=new MutationObserver(schedule);
// Child insertion, panel visibility, theme selection and custom card colors.
// Inline style is deliberately not observed: avoids self-triggered mutation loops.
observer.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open","class","aria-expanded"]});
observer.observe(document.body,{attributes:true,attributeFilter:["data-prek-background"]});
root.addEventListener("click",schedule);root.addEventListener("change",schedule);
window.addEventListener("khaemenes-family-changed",schedule);
window.addEventListener("storage",schedule);window.addEventListener("pageshow",schedule);window.addEventListener("focus",schedule);
window.addEventListener("resize",schedule);window.addEventListener("load",schedule,{once:true});
schedule();
window.KhaemenesPrekProfileContrast=Object.freeze({refresh:schedule});
})();
