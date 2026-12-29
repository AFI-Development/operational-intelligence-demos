import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const demo=process.argv[2]??path.join(base,'insurance-premium-audit-preparation-dashboard-demo.html');
const priv=process.argv[3];
let passed=0;
function check(label,fn){try{fn();passed++;console.log('PASS '+label);}catch(e){console.error('FAIL '+label,e.message);process.exitCode=1;}}
function load(file){const h=fs.readFileSync(file,'utf8'),m=h.match(/<script>([\s\S]*?)<\/script>/g);assert.equal(m.length,1);assert(!/<script[^>]+src=/i.test(h));const v=vm.createContext({console});vm.runInContext(m[0].slice(8,-9),v);return{h,v,run:(s)=>vm.runInContext(s,v)};}
const {h,run}=load(demo);
check('fixture dimensions and exact workload totals',()=>assert.equal(run('JSON.stringify(totals(initial()))'),'{"cases":3,"ready":1,"overdue":1,"soon":1,"unknown":1,"open":5,"overdueItems":4}'));
check('each case timing plus supported / unsupported extension',()=>assert.equal(run('JSON.stringify(initial().cases.map(c=>{const x=caseSummary(c,"2026-12-29");return [x.t.date,x.t.days,x.ready,x.open,x.reviewed,x.overdue,!!x.t.error]}))'),'[["2027-01-05",7,false,3,3,2,false],["2027-01-03",5,true,0,4,0,false],["2026-12-26",-3,false,2,1,2,true]]'));
check('deadline date boundary, leap year and invalid day',()=>assert.equal(run('JSON.stringify([dateOK("2028-02-29"),dateOK("2026-02-29"),difference("2027-01-05","2026-12-29"),difference("2026-12-29","2026-12-29"),difference("2026-02-31","2026-12-29")])'),'[true,false,7,0,null]'));
check('unknown and unsupported deadline never considered on time',()=>assert.equal(run('(()=>{const c=initial().cases[0];c.originalDue="";return timing(c,"2026-12-29").days===null&&!!timing(c,"2026-12-29").error})()'),true));
check('unsupported extension retains original deadline',()=>assert.equal(run('(()=>{const c=initial().cases[0];c.extensionRef="";return timing(c,"2026-12-29").date==="2026-12-24"&&timing(c,"2026-12-29").days===-5})()'),true));
check('extension earlier than original rejected',()=>assert.equal(run('(()=>{const c=initial().cases[0];c.extendedDue="2026-12-23";return !!deadline(c).error&&deadline(c).date==="2026-12-24"})()'),true));
check('required received evidence without review is held',()=>assert.equal(run('itemState(initial().cases[0].items[3],"2026-12-29")'),"Awaiting review"));
check('carrier-specific documented N/A not counted as required reviewed',()=>assert.equal(run('(()=>{const c=initial().cases[0],s=caseSummary(c,"2026-12-29");return s.na===1&&s.requiredReviewed===2&&s.reviewed===3})()'),true));
check('blank N/A evidence cannot be reviewed',()=>assert.equal(run('(()=>{const r=initial().cases[0].items[4];r.evidenceRef="";return !reviewValid(r,"2026-12-29")&&itemPrereqs(r).length>0})()'),true));
check('unknown applicability despite evidence held',()=>assert.equal(run('(()=>{const r=initial().cases[0].items[0];r.scope="Undetermined";return itemState(r,"2026-12-29")==="Clarification"})()'),true));
check('same owner review prohibited case-insensitively',()=>assert.equal(run('(()=>{const r=initial().cases[0].items[3];try{reviewItem(r,{reviewer:"  DEMO PURCHASING ",date:"2026-12-29",ref:"R",note:"Checked"},"2026-12-29")}catch(e){return /differ/.test(e.message)}return false})()'),true));
check('future-dated item review refused',()=>assert.equal(run('(()=>{const r=initial().cases[0].items[3];try{reviewItem(r,{reviewer:"Other",date:"2026-12-30",ref:"R",note:"Checked"},"2026-12-29")}catch(e){return /date/.test(e.message)}return false})()'),true));
check('received item can be independently reviewed',()=>assert.equal(run('(()=>{const r=initial().cases[0].items[3];reviewItem(r,{reviewer:"Other",date:"2026-12-29",ref:"R",note:"Checked"},"2026-12-29");return reviewValid(r,"2026-12-29")})()'),true));
check('case scope change invalidates every row and package review',()=>assert.equal(run('(()=>{const c=initial().cases[1];editCase(c,{...Object.fromEntries(CASE_FIELDS.map(([k])=>[k,c[k]])),basis:"Different"});return !c.review&&c.items.every(r=>r.review===null)&&!caseSummary(c,"2026-12-29").ready})()'),true));
check('unchanged case does not invalidate approval',()=>assert.equal(run('(()=>{const c=initial().cases[1];editCase(c,Object.fromEntries(CASE_FIELDS.map(([k])=>[k,c[k]])));return caseSummary(c,"2026-12-29").ready})()'),true));
check('changed evidence invalidates independent + package review',()=>assert.equal(run('(()=>{const c=initial().cases[1],r=c.items[0];editItem(c,r,{...Object.fromEntries(ITEM_FIELDS.map(([k])=>[k,r[k]])),evidenceRef:"NEW"});return !c.review&&!r.review&&!caseSummary(c,"2026-12-29").ready})()'),true));
check('direct snapshot item edits invalidate local bound review',()=>assert.equal(run('(()=>{const s=initial();s.cases[1].items[0].action="Altered";return !caseSummary(validate(s).cases[1],s.asOf).ready})()'),true));
check('direct package context edit invalidates package binding',()=>assert.equal(run('(()=>{const s=initial();s.cases[1].basis="Altered";return !caseSummary(validate(s).cases[1],s.asOf).ready})()'),true));
check('scope inventory changes invalidate package binding',()=>assert.equal(run('(()=>{const c=initial().cases[1];c.items.pop();return !caseSummary(c,"2026-12-29").ready})()'),true));
check('past effective deadline blocks even fully reviewed case',()=>assert.equal(run('caseSummary(initial().cases[1],"2027-01-04").ready'),false));
check('due today still eligible if all current reviews complete',()=>assert.equal(run('caseSummary(initial().cases[1],"2027-01-03").ready'),true));
check('past as-of date rejects future reviews',()=>assert.equal(run('caseSummary(initial().cases[1],"2026-12-26").ready'),false));
check('duplicate source references hold even with review',()=>assert.equal(run('(()=>{const c=initial().cases[1];c.items[1].requestRef=c.items[0].requestRef;return caseSummary(c,"2026-12-29").issues.some(x=>x.includes("Duplicate"))})()'),true));
check('package reviewer cannot be coordinator',()=>assert.equal(run('(()=>{const c=initial().cases[1];try{reviewPackage(c,{reviewer:c.coordinator,date:"2026-12-29",scopeRef:"X",ref:"Y"},"2026-12-29",true)}catch(e){return /differ/.test(e.message)}return false})()'),true));
check('package review requires explicit scope confirmation',()=>assert.equal(run('(()=>{const c=initial().cases[1];try{reviewPackage(c,{reviewer:"Another",date:"2026-12-29",scopeRef:"X",ref:"Y"},"2026-12-29",false)}catch(e){return /coverage/.test(e.message)}return false})()'),true));
check('prior review can be withdrawn and independently re-recorded',()=>assert.equal(run('(()=>{const c=initial().cases[1];c.review=null;if(caseSummary(c,"2026-12-29").ready)return false;reviewPackage(c,{reviewer:"Another",date:"2026-12-29",scopeRef:"X",ref:"Y"},"2026-12-29",true);return caseSummary(c,"2026-12-29").ready})()'),true));
check('held case cannot record package review',()=>assert.equal(run('(()=>{const c=initial().cases[0];try{reviewPackage(c,{reviewer:"Another",date:"2026-12-29",scopeRef:"X",ref:"Y"},"2026-12-29",true)}catch(e){return /unresolved/.test(e.message)}return false})()'),true));
check('management review predating item review refused',()=>assert.equal(run('(()=>{const c=initial().cases[1];try{reviewPackage(c,{reviewer:"Another",date:"2026-12-20",scopeRef:"X",ref:"Y"},"2026-12-29",true)}catch(e){return /date/.test(e.message)}return false})()'),true));
check('case with only N/A rows held',()=>assert.equal(run('(()=>{const c=initial().cases[0];c.items=[c.items[4]];return caseSummary(c,"2026-12-29").issues.some(x=>x.includes("At least one"))})()'),true));
check('invalid reversed period blocks',()=>assert.equal(run('(()=>{const c=initial().cases[1];c.periodStart="2027-01-01";return caseIssues(c).some(x=>x.includes("reversed"))})()'),true));
check('snapshot same-mode roundtrip retains correct readiness',()=>assert.equal(run('JSON.stringify(totals(validate(JSON.parse(JSON.stringify(initial())))))'),run('JSON.stringify(totals(initial()))')));
check('snapshot wrong mode refused',()=>assert.equal(run('(()=>{const s=initial();s.mode="private";try{validate(s)}catch(e){return true}return false})()'),true));
check('snapshot duplicate global request ID rejected',()=>assert.equal(run('(()=>{const s=initial();s.cases[1].items[0].id=s.cases[0].items[0].id;try{validate(s)}catch(e){return true}return false})()'),true));
check('snapshot duplicate case scope rejected',()=>assert.equal(run('(()=>{const s=initial(),a=s.cases[0],b=s.cases[1];for(const k of ["entity","carrier","policy","periodStart","periodEnd"])b[k]=a[k];try{validate(s)}catch(e){return true}return false})()'),true));
check('snapshot inconsistent counter rejected',()=>assert.equal(run('(()=>{const s=initial();s.nextItem=1;try{validate(s)}catch(e){return true}return false})()'),true));
check('snapshot invalid enum rejected',()=>assert.equal(run('(()=>{const s=initial();s.cases[0].items[0].scope="Invalid";try{validate(s)}catch(e){return true}return false})()'),true));
check('report includes held deadline, open questions and no-submission boundary',()=>assert.equal(run('(()=>{const t=reportText(initial().cases[2],"2026-12-29");return t.includes("2026-12-26")&&t.includes("HOLD:")&&t.includes("Need carrier clarification")&&t.includes("not a carrier submission")})()'),true));
check('HTML static IDs unique, CSP offline and mode distinction',()=>{const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]).filter(x=>!x.includes("'+"));assert.equal(ids.length,new Set(ids).size);assert(h.includes("connect-src 'none'"));});
if(priv){const p=load(priv);check('blank private mode contains no fixture or synthetic entity',()=>{assert.equal(p.run('initial().cases.length'),0);assert.equal(p.run('initial().asOf'),"");assert(!p.h.includes('Alder Trace Components'));assert.equal(p.run('initial().mode'),"private");});check('private logic same as public and empty gate remains held',()=>assert.equal(p.run('caseSummary(blankCase(),"2026-12-29").ready'),false));}
console.log(passed+' checks passed');
// DOM-binding smoke: handler wiring, computed render state, edit invalidation,
// case/request creation + removal, and reset. Not a real browser or layout test.
function domSmoke(file,mode){
 const html=fs.readFileSync(file,'utf8'),nodes=new Map();
 function newNode(id){return{id,value:'',textContent:'',dataset:{},onclick:null,onchange:null,checked:false,disabled:false,className:'',classList:{toggle(){}},focus(){},_html:'',
 get innerHTML(){return this._html},set innerHTML(v){this._html=v;index(v)},
 querySelectorAll(sel){return sel==='button'?[...this._html.matchAll(/<button[^>]*data-(case|item)="([^"]+)"/g)].map(m=>({dataset:{[m[1]]:m[2]},onclick:null})):[]}
 };}
 function index(markup){for(const m of markup.matchAll(/<(input|select|textarea|button|div|section|span|p|strong|main|footer|article|h2|h3|small)[^>]*\bid="([^"]+)"[^>]*>/g)){if(!nodes.has(m[2]))nodes.set(m[2],newNode(m[2]));const o=nodes.get(m[2]);const v=m[0].match(/\bvalue="([^"]*)"/);if(m[1]==='input')o.value=v?.[1]??'';if(m[1]==='select'){const body=markup.slice(m.index+m[0].length).split('</select>')[0],sel=body.match(/<option selected>([^<]*)/),first=body.match(/<option[^>]*>([^<]*)/);o.value=(sel||first)?.[1]??'';}if(m[1]==='textarea')o.value=markup.slice(m.index+m[0].length).split('</textarea>')[0];}}
 index(html);const get=id=>nodes.get(id)||null;const ctx=vm.createContext({console,document:{getElementById:get},confirm:()=>true,window:{print(){}}});vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
 const n=()=>vm.runInContext('state.cases.length',ctx);
 assert.equal(n(),mode==='demo'?3:0);
 assert(get('stats').innerHTML.includes('Handoff eligible'));
 assert.equal(typeof get('approvePackage').onclick,'function');
 if(mode==='demo'){assert(get('gate').innerHTML.includes('Not ready'));assert(get('queue').innerHTML.includes('Operations and locations'));get('withdrawItem').onclick();assert(get('reviewMsg').textContent.includes('withdrawn'));assert.equal(vm.runInContext('state.cases[0].items[0].review===null',ctx),true);}
 get('newCase').onclick();get('c_entity').value='Mock smoke case';get('c_carrier').value='Mock carrier';get('c_policy').value='TEST-1';get('saveCase').onclick();assert.equal(n(),mode==='demo'?4:1);
 get('newItem').onclick();get('i_title').value='Mock smoke request';get('saveItem').onclick();assert(get('queue').innerHTML.includes('Mock smoke request'));get('removeItem').onclick();assert(!get('queue').innerHTML.includes('Mock smoke request'));
 get('removeCase').onclick();assert.equal(n(),mode==='demo'?3:0);
 get('reset').onclick();assert.equal(n(),mode==='demo'?3:0);
}
check('demo DOM binding smoke: render, review withdrawal, add/remove case/request, reset',()=>domSmoke(demo,'demo'));
if(priv)check('private DOM binding smoke: empty render, add/remove case/request, reset',()=>domSmoke(priv,'private'));
console.log(passed+' total checks passed (DOM smoke is not real browser QA)');
