import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {fileURLToPath} from "node:url";
const path=process.argv[2]||fileURLToPath(new URL("./subcontractor-compliance-insurance-evidence-review-demo.html",import.meta.url));
const html=fs.readFileSync(path,"utf8");
const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const mod={exports:{}};vm.runInNewContext(script,{module:mod,Intl,Date,JSON,Object,Number,String,Math});const m=mod.exports;
let n=0;const test=(name,fn)=>{fn();console.log("PASS "+(++n)+" "+name);};
const sample=()=>m.sample(), t=s=>m.totals(s);
test("sample exact financial controls",()=>{const a=t(sample());assert.equal(a.gross,8500000);assert.equal(a.gl,8700000);assert.equal(a.bridge,200000);assert.equal(a.residualPaid,0);assert.equal(a.residualGL,0)});
test("review buckets and held handoff",()=>{const a=t(sample());assert.equal(a.buckets.Reviewed.count,4);assert.equal(a.buckets.Reviewed.amount,3850000);assert.equal(a.buckets.Held.count,2);assert.equal(a.buckets.Held.amount,3650000);assert.equal(a.buckets.Pending.amount,1000000);assert.equal(a.ready,false)});
test("renewal intervals combine",()=>{let s=sample(),e=m.dateEvidence(s.rows[0],s);assert.equal(e.status,"Recorded dates aligned");assert.equal(e.records.length,2)});
test("exclusive expiration / inclusive service date",()=>{let s=sample();let r=s.rows[0];r.start="2026-07-01";r.end=r.start;s.certs.splice(1,1);assert.equal(m.dateEvidence(r,s).status,"No qualifying record")});
test("gap exact range",()=>{let s=sample();assert.equal(m.dateEvidence(s.rows[1],s).gaps.join(),"2026-05-01 to 2026-05-31")});
test("overlap does not double count or create gap",()=>{let s=sample();s.certs[1].effective="2026-06-01";assert.equal(m.dateEvidence(s.rows[0],s).gaps.length,0);assert.equal(t(s).gross,8500000)});
test("mismatched insured name ineligible",()=>{let s=sample();s.certs[0].insured="Wrong";assert.equal(m.dateEvidence(s.rows[0],s).status,"Recorded date gap")});
test("unknown cancellation check ineligible",()=>{let s=sample();s.certs[0].status="unknown";assert.equal(m.dateEvidence(s.rows[0],s).status,"Recorded date gap")});
test("duplicate certificate ID ineligible",()=>{let s=sample();s.certs.push(m.copy(s.certs[0]));assert.equal(m.dateEvidence(s.rows[0],s).status,"Recorded date gap")});
test("different policy evidence type not interchangeable",()=>{let s=sample();s.rows[5].type="WC";assert.equal(m.dateEvidence(s.rows[5],s).status,"No qualifying record")});
test("documented carrier response does not erase date observation",()=>{let s=sample();let x=t(s).rows[4];assert.equal(x.stage,"Reviewed");assert.equal(x.ev.status,"No qualifying record");assert.equal(x.p,750000)});
test("unsupported carrier disposition held",()=>{let s=sample();s.rows[4].carrierRef="";assert.equal(t(s).rows[4].stage,"Held")});
test("unknown relationship held despite aligned dates",()=>{let s=sample();assert.equal(t(s).rows[3].stage,"Held");assert.equal(t(s).rows[3].ev.status,"Recorded dates aligned")});
test("duplicate segment blocks both",()=>{let s=sample();s.rows[1].segment=s.rows[0].segment.toLowerCase();assert.equal(t(s).rows[0].stage,"Held");assert.equal(t(s).rows[1].stage,"Held")});
test("vendor ID/name conflict blocks",()=>{let s=sample();s.rows[6].vendor="Other";assert.equal(t(s).rows[0].stage,"Held")});
test("negative and blank payment unknown not zero",()=>{let s=sample();s.rows[0].paid="-1";assert.equal(t(s).gross,null);s.rows[0].paid="";assert.equal(t(s).gross,null)});
test("invalid materials and unsupported nonzero materials",()=>{let s=sample();s.rows[0].material="18001";assert.equal(t(s).rows[0].stage,"Held");s.rows[0].material="1";s.rows[0].materialRef="";assert.equal(t(s).rows[0].stage,"Held")});
test("exact cents and malformed money",()=>{assert.equal(m.cents("0.01"),1);assert.equal(m.cents("-1.05"),-105);assert.equal(m.cents("1.001"),null);assert.equal(m.cents("1e3"),null);assert.equal(m.cents(""),null)});
test("invalid date and out-of-window service held",()=>{let s=sample();s.rows[0].start="2026-02-30";assert.equal(t(s).rows[0].stage,"Held");s.rows[0].start="2025-12-01";assert.equal(t(s).rows[0].stage,"Held")});
test("scope incomplete blocks row signoff",()=>{let s=sample();s.scope.populationConfirmed=false;assert.equal(t(s).rows[0].stage,"Held");assert.equal(m.reviewRow(s,0,"Other","2026-12-10"),false)});
test("unsupported signed bridge blocks",()=>{let s=sample();s.scope.bridgeRef="";assert.equal(t(s).residualGL,0);assert.equal(t(s).rows[0].stage,"Held")});
test("independent reviewer and valid date required",()=>{let s=sample();assert.equal(m.reviewRow(s,2," alex example ","2026-12-10"),false);assert.equal(m.reviewRow(s,2,"Independent","2026-12-16"),false);assert.equal(m.reviewRow(s,2,"Independent","2026-12-10"),true)});
test("scope and cert edits invalidate reviews",()=>{let s=sample();m.change(s,"certs",0,"source","edited");assert.equal(t(s).buckets.Reviewed.count,0);s=sample();m.change(s,"scope",0,"request","edited");assert.equal(t(s).buckets.Reviewed.count,0)});
test("segment identity edit invalidates all",()=>{let s=sample();m.change(s,"rows",1,"segment","NEW");assert.equal(t(s).buckets.Reviewed.count,0)});
test("ordinary row edit invalidates only that row",()=>{let s=sample();m.change(s,"rows",0,"service","Revised service");assert.equal(t(s).buckets.Reviewed.count,3)});
test("restored edited row binding no longer valid",()=>{let s=sample();s.rows[0].service="Manual edit";assert.equal(t(s).rows[0].stage,"Pending")});
test("same-mode snapshot valid; invalid shape rejected",()=>{let s=JSON.parse(JSON.stringify(sample()));assert(m.validate(s,"demo"));assert(!m.validate(s,"private"));s.rows[0].review={by:"x"};assert(!m.validate(s,"demo"))});
test("blank master has no false ready state",()=>{let s=m.blank("private");assert(m.validate(s,"private"));assert.equal(t(s).gross,null);assert.equal(t(s).ready,false)});
test("complete management gate and invalidation",()=>{let s=sample();s.certs[2].expires="2026-06-01";s.rows[3].worker="documented";for(let i=0;i<s.rows.length;i++)assert(m.reviewRow(s,i,"Row reviewer","2026-12-10"));assert(t(s).ready);assert.equal(m.reviewPackage(s,"Row reviewer","2026-12-11"),false);assert.equal(m.reviewPackage(s,"Manager","2026-12-09"),false);assert(m.reviewPackage(s,"Manager","2026-12-11"));assert(t(s).approved);m.change(s,"rows",0,"service","Edited");assert(!t(s).approved)});
test("independent residual prevents handoff even if all reviewed",()=>{let s=sample();s.certs[2].expires="2026-06-01";s.rows[3].worker="documented";s.scope.controlPaid="85001";for(let i=0;i<s.rows.length;i++)assert(m.reviewRow(s,i,"Reviewer","2026-12-10"));assert.equal(t(s).residualPaid,-100);assert(!t(s).ready)});
test("DOM binding and offline assets",()=>{assert.match(html,/const MODE="demo"/);for(const id of ["gross","tableBody","certs","rows","packageStatus","summaryText","save","restore"])assert(html.includes('id="'+id+'"'));assert(!/<script[^>]+src=|<link[^>]+rel="stylesheet"/i.test(html))});
console.log(n+" tests passed");
// Minimal non-browser DOM harness checks app initialization, visible metrics and event wiring.
function domSmoke(source,mode){
 const scripts=[...source.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(x=>x[1]);
 const elems=new Map(), listeners={};
 const element=id=>{if(!elems.has(id))elems.set(id,{id,textContent:"",innerHTML:"",value:"",className:"",click(){},lastElementChild:{open:false}});return elems.get(id)};
 const doc={getElementById:element,addEventListener:(k,f)=>listeners[k]=f};
 const env=vm.createContext({document:doc,Intl,Date,JSON,Object,Number,String,Math,confirm:()=>true,window:{print(){}},console});
 for(const sc of scripts)vm.runInContext(sc,env);
 assert.equal(element("gross").textContent,mode==="demo"?"$85,000.00":"Unknown");
 assert(element("packageStatus").textContent.includes("held"));
 assert.equal(typeof element("save").onclick,"function");
 assert.equal(typeof element("file").onchange,"function");
 assert.equal(typeof listeners.input,"function");
 if(mode==="demo"){listeners.input({target:{dataset:{group:"rows",index:"0",key:"service"},type:"text",value:"Changed"}});assert(element("rowshead0").textContent.endsWith("Pending"));element("reset").onclick();assert(element("rowshead0").textContent.endsWith("Reviewed"));}
 else {element("addRow").onclick();assert(element("rowshead0").textContent.includes("Held"));element("addCert").onclick();assert(element("certshead0").textContent.includes("New evidence"));}
}
test("demo initialization and edit/reset event smoke",()=>domSmoke(html,"demo"));
if(process.argv[3]){
 const privateHtml=fs.readFileSync(process.argv[3],"utf8");
 test("private master initialization, add row/certificate event smoke",()=>{assert.match(privateHtml,/const MODE="private"/);domSmoke(privateHtml,"private")});
}
console.log("Final count: "+n+" tests passed");
