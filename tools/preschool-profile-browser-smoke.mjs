import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root=process.cwd();
const academy=path.join(root,"shared-academy");
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".png":"image/png"};
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1024,height:860},acceptDownloads:true,reducedMotion:"reduce"});
const page=await context.newPage();
const errors=[];
page.on("pageerror",err=>errors.push(err.message));
await page.route("https://vervenveda.com/**",async route=>{
 const pathname=new URL(route.request().url()).pathname;
 let home=root,local=pathname;
 if(pathname.startsWith("/Khaemenes_Preschool.github.io/"))local=pathname.slice("/Khaemenes_Preschool.github.io".length);
 else if(pathname.startsWith("/Khaemenes_Academy.github.io/")){home=academy;local=pathname.slice("/Khaemenes_Academy.github.io".length)}
 else return route.fulfill({status:404,body:"Unavailable in isolated smoke test"});
 let filename=path.resolve(home,"."+local);
 if(!filename.startsWith(home+path.sep)&&filename!==home)return route.fulfill({status:403,body:"Forbidden"});
 try{
  if(fs.statSync(filename).isDirectory())filename=path.join(filename,"index.html");
  const data=fs.readFileSync(filename);
  await route.fulfill({status:200,body:data,contentType:mime[path.extname(filename)]||"application/octet-stream"});
 }catch{await route.fulfill({status:404,body:"Not found"})}
});
/* Click the real Profile UI panels before testing their protected controls.
   Previously this regression assumed all child/guardian studios always displayed. */
async function showPanel(key){
 const panel=page.locator("#prek-panel-"+key);
 const tile=page.locator('[data-prek-panel="'+key+'"]');
 if(await tile.count()){
  if(await tile.getAttribute("aria-expanded")!=="true")await tile.click();
 }else if(key==="pictureTitle"){
  // Original picture inputs remain available to data-isolation regression,
  // but the new public My Picture tile uses the universal guarded editor.
  await panel.evaluate(el=>{el.hidden=false;el.style.setProperty("display","block","important")});
 }else throw new Error("No user action to open panel "+key);
 await panel.waitFor({state:"visible"});
}
async function adultConfirm(){
 const accordion=page.locator("#khaePrekUniversalLookEntry .prek-picture-accordion");
 await accordion.waitFor({state:"attached"});
 if(!(await accordion.evaluate(el=>el.open)))await accordion.locator("summary").click();
 await page.locator("#adultConfirm").check();
}
const url="https://vervenveda.com/Khaemenes_Preschool.github.io/student-profile/";
try{
 await page.goto(url,{waitUntil:"domcontentloaded"});
 await page.waitForTimeout(100);
 assert.equal(await page.locator("#profileStudio").isVisible(),false,"no fabricated learner in guest mode");
 assert.match(await page.locator("#accountNote").innerText(),/No active Pre-K/);
 console.log("PASS guest boundary: no automatic account or phantom studio");
 const first=await page.evaluate(()=>{
  const R=window.KhaemenesFamilyRegistry;
  if(!R)throw new Error("Academy family registry should load");
  const fam=R.createFamily({displayName:"Browser QA",adultName:"QA Parent"});
  const a=R.registerLearner({familyId:fam.familyId,nickname:"QA Sunshine",stage:"preschool",grade:"pre-k"});
  const b=R.registerLearner({familyId:fam.familyId,nickname:"QA Moonbeam",stage:"preschool",grade:"pre-k"});
  R.setActive({familyId:fam.familyId,learnerId:a.learnerId});
  return {a:a.learnerId,b:b.learnerId};
 });
 assert.equal(await page.locator("#childTitle").innerText(),"QA Sunshine");
 assert.equal(await page.locator("#learnerSelect option").count(),2);
 await showPanel("learningStudio");
 assert.equal(await page.locator("#profileStudio").isVisible(),true);
 await adultConfirm();
 await showPanel("backgroundTitle");
 await page.locator("#backgroundChoices button[data-theme='forest']").click();
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"forest");
 await page.reload({waitUntil:"domcontentloaded"});
 await page.waitForTimeout(80);
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"forest");
 assert.equal(await page.locator("#childTitle").innerText(),"QA Sunshine");
 console.log("PASS profile appearance persists on reload");
 await page.evaluate(id=>{
  const C=window.KhaemenesLearningContinuation;
  C.publish({learnerId:id,courseId:"qa-wrong-route",stage:"preschool",courseTitle:"Wrong cross-stage route",nextTitle:"Wrong cross-stage route",nextHref:"https://vervenveda.com/Khaemenes_KinderGarden.github.io/graduation/"});
  window.dispatchEvent(new Event("khaemenes-learning-continuation-changed"));
 },first.a);
 await page.locator("#firstStepLink").waitFor({state:"visible"});
 assert.doesNotMatch(await page.locator("#nextStep").innerText(),/Wrong cross-stage route/);
 assert.match(await page.locator("#firstStepLink").getAttribute("href"),/Khaemenes_Preschool\.github\.io/);
 await page.evaluate(id=>window.KhaemenesLearningContinuation.removeCourse(id,"qa-wrong-route"),first.a);
 console.log("PASS Pre-K rejects unrelated ecosystem continuation links"); 
 const lookKey="khaemenes_preschool_visual_profile_v1:"+encodeURIComponent(first.a);
 await page.evaluate(key=>{
  const v=JSON.parse(localStorage.getItem(key));v.theme="ocean";localStorage.setItem(key,JSON.stringify(v));
  window.dispatchEvent(new StorageEvent("storage",{key}));
 },lookKey);
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"ocean");
 await page.evaluate(key=>{
  const v=JSON.parse(localStorage.getItem(key));v.theme="forest";localStorage.setItem(key,JSON.stringify(v));
  window.dispatchEvent(new StorageEvent("storage",{key}));
 },lookKey);
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"forest");
 console.log("PASS Pre-K visual changes from another tab refresh selected learner");
 await showPanel("pictureTitle");
 assert.equal(await page.locator("#avatarChoices button").count(),8,"Pre-K should have eight supported avatars");
 assert.equal(await page.locator("#avatarChoices button[data-avatar='🐝']").count(),1);
 assert.equal(await page.locator("#avatarChoices button[data-avatar='🐢']").count(),1);
 await adultConfirm();
 const favoriteId=await page.evaluate(()=>window.KhaemenesPreschoolCatalog.childActivities()[0].id);
 await showPanel("pinsTitle");
 await page.locator("#adventureSelect").selectOption(favoriteId);
 await showPanel("pinsTitle");
 await page.locator("#pinAdventure").click();
 assert.match(await page.locator("#pinStatus").innerText(),/pinned for this learner/i);
 let favoriteSnapshot=await page.evaluate(id=>JSON.parse(localStorage.getItem("khaemenes_profile_favorites_v1")),first.a);
 assert.deepEqual(favoriteSnapshot[first.a],[favoriteId],"pin must reuse the existing learner-scoped Preschool favorites record");
 await page.reload({waitUntil:"domcontentloaded"});
 assert.match(await page.locator("#favoritePill").getAttribute("aria-label"),/^1 pinned favorites\./);
 console.log("PASS full Pre-K adventure pin is stored under existing Preschool favorites identity");
 await adultConfirm();
 await page.evaluate(()=>{window.__printCalls=0;window.print=()=>{window.__printCalls++}});
 await showPanel("backgroundTitle");
 await page.locator("#printProfile").click();
 assert.equal(await page.evaluate(()=>window.__printCalls),1,"print button should call browser print");
 console.log("PASS guardian-assisted printable profile action");
 await adultConfirm();
 await showPanel("pictureTitle");
 await page.locator("#avatarChoices button[data-avatar='🦋']").click();
 assert.equal((await page.locator("#photoPreview").innerText()).trim(),"🦋");
 const tinyPng=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9pXmKr8AAAAASUVORK5CYII=","base64");
 await showPanel("pictureTitle");
 await page.locator("#childPhoto").setInputFiles({name:"qa.png",mimeType:"image/png",buffer:tinyPng});
 await page.locator("#photoPreview img").waitFor({state:"attached",timeout:3000});
 assert.match(await page.locator("#photoPreview img").getAttribute("src"),/^data:image\/jpeg;base64,/);
 console.log("PASS photo upload converts to browser-local JPEG preview");
 await showPanel("kindergartenHandoff");
 await page.locator("#showHandoff").click();
 assert.equal(await page.locator("#showHandoff").getAttribute("aria-expanded"),"true");
 assert.equal(await page.locator("#handoffPicture img").count(),1,"handoff preview should show current child photo");
 assert.match(await page.locator("#handoffDetails").innerText(),/forest background/i);
 assert.match(await page.locator("#handoffFavorites").innerText(),/1 pinned Pre-K adventures/i);
 assert.equal(await page.evaluate(()=>window.KhaemenesFamilyRegistry.getLearner().stage),"preschool","preview must not promote learner");
 await showPanel("backgroundTitle");
 await page.locator("#backgroundChoices button[data-theme='sunset']").click();
 assert.match(await page.locator("#handoffDetails").innerText(),/sunset background/i);
 await showPanel("backgroundTitle");
 await page.locator("#backgroundChoices button[data-theme='forest']").click();
 console.log("PASS informative kindergarten preview tracks current Pre-K photo and theme without changing placement");
 await showPanel("learningStudio");
 await page.locator("#pv2Goal").fill("Sing the ABC song");
 await showPanel("learningStudio");
 await page.locator("#pv2SaveCompass").click();
 await showPanel("learningStudio");
 await page.locator("#learnerSelect").selectOption(first.b);
 assert.equal(await page.locator("#adultConfirm").isChecked(),false,"new child must require new adult confirmation");
 assert.equal(await page.locator("#childTitle").innerText(),"QA Moonbeam");
 assert.equal(await page.locator("#photoPreview img").count(),0);
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"sky");
 assert.notEqual(await page.locator("#pv2Goal").inputValue(),"Sing the ABC song");
 assert.match(await page.locator("#favoritePill").getAttribute("aria-label"),/^0 pinned favorites\./,"other child must have independent favorites");
 let map=await page.evaluate(()=>JSON.parse(localStorage.getItem("khaemenes_profile_favorites_v1")));
 assert.equal(map[first.b],undefined,"switching children must not manufacture another child's favorites");

 await adultConfirm();
 await showPanel("backgroundTitle");
 await page.locator("#backgroundChoices button[data-theme='ocean']").click();
 await showPanel("learningStudio");
 await page.locator("#learnerSelect").selectOption(first.a);
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"forest");
 assert.equal(await page.locator("#photoPreview img").count(),1);
 assert.equal(await page.locator("#pv2Goal").inputValue(),"Sing the ABC song");
 console.log("PASS same-family learner switch isolates photos, themes, and Academy goals");
 assert.match(await page.locator("#favoritePill").getAttribute("aria-label"),/^1 pinned favorites\./);
 await adultConfirm();
 await showPanel("pinsTitle");
 await page.locator("#adventureSelect").selectOption(favoriteId);
 await showPanel("pinsTitle");
 await page.locator("#unpinAdventure").click();
 assert.match(await page.locator("#favoritePill").getAttribute("aria-label"),/^0 pinned favorites\./);
 const clean=await page.evaluate(()=>JSON.parse(localStorage.getItem("khaemenes_profile_favorites_v1")));
 assert.deepEqual(clean[first.a],[],"unpin must update original favorites record without affecting siblings");
 assert.equal(clean[first.b],undefined);
 console.log("PASS Pre-K unpin removes only the selected learner's existing favorite");

 await showPanel("pinsTitle");
 await page.locator("#pinPreschoolPath").click();
 assert.match(await page.locator("#pinnedActivities").innerText(),/My Preschool Pathway/);
 assert.match(await page.locator("#favoritePill").getAttribute("aria-label"),/^1 pinned favorites\./);
 const pathPins=await page.evaluate(id=>JSON.parse(localStorage.getItem("khaemenes_course_pins_v1")).learners[id],first.a);
 assert.equal(pathPins.filter(x=>x.id==="khaemenes-preschool").length,1);
 await showPanel("learningStudio");
 await page.locator("#learnerSelect").selectOption(first.b);
 assert.doesNotMatch(await page.locator("#pinnedActivities").innerText(),/My Preschool Pathway/);
 await showPanel("learningStudio");
 await page.locator("#learnerSelect").selectOption(first.a);
 await adultConfirm();
 await showPanel("pinsTitle");
 await page.locator("#unpinPreschoolPath").click();
 assert.doesNotMatch(await page.locator("#pinnedActivities").innerText(),/My Preschool Pathway/);
 assert.equal(await page.evaluate(()=>window.KhaemenesFamilyRegistry.getLearner().stage),"preschool");
 console.log("PASS Pre-K pathway pin and unpin preserve sibling isolation and placement");
 const download=page.waitForEvent("download");
 await showPanel("backgroundTitle");
 await page.locator("#exportLook").click();
 const exported=await download;
 assert.match(exported.suggestedFilename(),/^khaemenes-prek-visual-.*\.json$/);
 console.log("PASS visual bundle export");
 const wrong={schema:"khaemenes.prek-visual.v1",learnerId:first.b,theme:"night",avatar:"🐝",photo:""};
 await showPanel("backgroundTitle");
 await page.locator("#importLook").setInputFiles({name:"other-child.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(wrong))});
 await page.waitForFunction(()=>/belongs to another learner/i.test(document.getElementById("lookStatus")?.textContent||""),null,{timeout:3000});
 assert.equal(await page.locator("body").getAttribute("data-prek-background"),"forest","wrong-child backup cannot overwrite appearance");
 console.log("PASS wrong-child restore denied");
 await page.setViewportSize({width:390,height:844});
 const viewport=await page.evaluate(()=>({width:window.innerWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(viewport.scroll<=viewport.width+5,"Pre-K mobile profile has horizontal overflow: "+JSON.stringify(viewport));
 assert.ok(await page.locator("#firstStepLink").isVisible(),"next-step link should remain accessible");
 console.log("PASS mobile Pre-K profile layout");

 assert.deepEqual(errors,[],"uncaught JavaScript errors: "+JSON.stringify(errors));
 await page.evaluate(()=>{
  const R=window.KhaemenesFamilyRegistry;
  const f=R.createFamily({displayName:"Mixed Stage QA",adultName:"QA Adult"});
  const p=R.registerLearner({familyId:f.familyId,nickname:"Only Preschool Child",stage:"preschool",grade:"pre-k"});
  const k=R.registerLearner({familyId:f.familyId,nickname:"Older Kindergarten Child",stage:"kindergarten",grade:"k"});
  R.setActive({familyId:f.familyId,learnerId:k.learnerId});
 });
 await showPanel("learningStudio");
 assert.equal(await page.locator("#learnerSwitch").isVisible(),true,"one Pre-K child must be selectable while Kindergarten sibling is active");
 await page.locator("#learnerSelect option").first().evaluate(x=>{x.selected=true});
 await showPanel("learningStudio");
 await page.locator("#learnerSelect").selectOption({index:0});
 assert.equal(await page.locator("#childTitle").innerText(),"Only Preschool Child");
 console.log("PASS one Pre-K learner can be reached while another grade is active");
 await page.goto("https://vervenveda.com/Khaemenes_Preschool.github.io/graduation/",{waitUntil:"domcontentloaded"});
 const ids=await page.evaluate(()=>{
  const R=window.KhaemenesFamilyRegistry,f=R.getFamily();
  const a=f.learners.find(x=>x.nickname==="Only Preschool Child");
  const b=R.registerLearner({familyId:f.familyId,nickname:"Second Preschool Child",stage:"preschool",grade:"pre-k"});
  const key="creche-preschool-graduation-v1",root={version:1,records:{}};
  root.records[a.learnerId]={completed:{backpack:true,pattern:true,kindness:true},certificateUnlocked:true,nickname:"Only Preschool Child"};
  localStorage.setItem(key,JSON.stringify(root));
  R.setActive({familyId:f.familyId,learnerId:a.learnerId});
  return {a:a.learnerId,b:b.learnerId};
 });
 await page.reload({waitUntil:"domcontentloaded"});
 assert.match(await page.locator("#progressCount").innerText(),/3 of 3/);
 assert.equal(await page.locator("#certificateOutput").evaluate(n=>n.classList.contains("show")),true);
 await page.evaluate(ids=>{
  const R=window.KhaemenesFamilyRegistry,f=R.getFamily();R.setActive({familyId:f.familyId,learnerId:ids.b});
 },ids);
 assert.match(await page.locator("#progressCount").innerText(),/0 of 3/,"sibling must not inherit celebration stars");
 assert.equal(await page.locator("#certificateOutput").evaluate(n=>n.classList.contains("show")),false);
 assert.equal(await page.locator("#printCertificate").isDisabled(),true);
 const firstRecord=await page.evaluate(ids=>JSON.parse(localStorage.getItem("creche-preschool-graduation-v1")).records[ids.a],ids);
 assert.equal(firstRecord.certificateUnlocked,true);
 console.log("PASS Preschool graduation stars and certificate remain isolated between siblings");
 console.log("PASS complete Pre-K profile browser smoke");
}finally{await context.close();await browser.close()}
