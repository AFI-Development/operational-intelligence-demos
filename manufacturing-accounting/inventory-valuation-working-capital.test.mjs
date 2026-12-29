import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./inventory-valuation-working-capital-optimization-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,DEMO,empty,blank,derive,format,usd,decimal,sig,status,review,invalidateAll,invalidatePackage,totals,aggregate,pkgStatus,pkgReview,initial,validate}',ctx);return ctx.api}
const x=load(file),n=o=>JSON.parse(JSON.stringify(o)),s=x.initial(),d=s.items,fmt=(r,p=2)=>r===null?null:x.format(r,p);
a.deepEqual(n(x.totals(s)),{count:9,vhold:3,phold:2,both:1,vreviewed:1,previewed:1});
const expected=[
['reviewed','reviewed','5700.00','0.00','60.00','80.00','0.00','10.00','650.00','570.00'],
['pending','pending','1360.00','40.00','26.00','47.00','0.00','0.00',null,null],
['pending','pending','500.00','0.00','400.00','500.00','0.00','400.00','70.00','100.00'],
['pending','pending','100.00','0.00','90.00','120.00','100.00','0.00',null,null],
['pending','hold','400.00','400.00',null,null,null,null,null,null],
['pending','pending','750.00','0.00','15.00','25.00','0.00','5.00','120.00','125.00'],
['hold','hold','200.00','5.00','20.00','30.00','0.00','70.00',null,null],
['hold','pending',null,null,'15.00','20.00','0.00','0.00',null,null],
['hold','pending','275.00','0.00','40.00','70.00','0.00','30.00',null,null]];
for(const [i,e] of expected.entries()){const {valuation:v,planning:p}=x.derive(d[i],s);a.deepEqual([x.status(d[i],s,'valuation'),x.status(d[i],s,'planning'),fmt(v.screened),fmt(v.reduction),...['trigger','target','order','excess','scenarioCash','scenarioCarrying'].map(k=>fmt(p[k]))],e)}
a.equal(x.derive(d[4],s).valuation.age,200);a.equal(x.derive(d[5],s).valuation.priorReview,true);a.equal(fmt(x.derive(d[8],s).planning.excessCarrying),null);
a.deepEqual([6,8].map(i=>fmt(x.derive(d[i],s).valuation.bookResidual)),['−5.00','5.00']);
const ag=x.aggregate(s);a.deepEqual(['gross','allow','net','glNet','reduction','screenedEligible','scenarioCarrying','scenarioCash','reviewedCash'].map(k=>fmt(ag[k])),['11220.00','490.00','10730.00','10730.00','440.00','8810.00','795.00','840.00','650.00']);a.equal(ag.eligible,6);a.equal(ag.scenarioCount,3);a.equal(ag.reviewedScenarioCount,1);
a.ok(ag.rows.every(v=>fmt(v.residual)==='0.00'));a.equal(x.pkgStatus(s),'hold');
a.deepEqual([fmt(ag.metrics.avg),fmt(ag.metrics.dio),fmt(ag.metrics.annual),ag.metrics.days],['10865.00','36.22','10.08',30]);
function changed(i,patch){const z=n(s);Object.assign(z.items[i],patch);return z}
function held(i,patch,kind,term){const z=changed(i,patch),r=x.derive(z.items[i],z)[kind];a.equal(x.status(z.items[i],z,kind),'hold');a.ok(r.issues.some(t=>t.includes(term)),r.issues.join('; '))}
held(0,{verified:'99'},'valuation','quantity differ');held(0,{book:''},'planning','quantities');held(0,{condition:'damaged / quarantined'},'valuation','Out-of-scope');held(0,{kind:'WIP'},'valuation','Out-of-scope');held(0,{oldest:'2026-12-29'},'valuation','oldest');held(0,{aged:'1'},'valuation','conflict');held(0,{aged:'101'},'planning','cannot exceed');held(0,{gross:'5700.001'},'valuation','Gross cost');held(0,{fgPrice:''},'valuation','selling price');held(2,{rawCeiling:''},'valuation','raw-material');held(2,{fgPrice:'1'},'valuation','raw-material');
held(0,{demand:'0'},'planning','No observed demand');held(0,{commit:'101'},'planning','Commitments exceed');held(0,{incoming:''},'planning','Valid demand');held(0,{multiple:'0'},'planning','positive');held(0,{reviewDays:'0'},'planning','positive');held(0,{reduce:'11'},'planning','exceeds');held(0,{cash:''},'planning','Optional reduction');held(0,{scenarioRef:''},'planning','Optional reduction');
const dup=changed(0,{sku:d[1].sku.toLowerCase(),location:d[1].location});a.equal(x.status(dup.items[0],dup,'valuation'),'hold');a.equal(x.aggregate(dup).metrics,null);const neg=changed(0,{fgPrice:'1',fgCost:'2'});a.equal(x.derive(neg.items[0],neg).valuation.negativeEstimate,true);a.equal(fmt(x.derive(neg.items[0],neg).valuation.screened),'0.00');
const age=changed(0,{oldest:'2026-09-29',aged:'1'});a.equal(x.derive(age.items[0],age).valuation.age,90);a.equal(x.derive(age.items[0],age).valuation.issues.length,0);
const zero=changed(3,{book:'0',verified:'0',gross:'0',net:'0',oldest:'',aged:'0',commit:'0',incoming:'0'});a.equal(x.derive(zero.items[3],zero).valuation.issues.length,0);a.equal(fmt(x.derive(zero.items[3],zero).planning.order),'125.00');
const frac=changed(0,{book:'0.3333',verified:'0.3333',gross:'1.00',net:'1.00',fgPrice:'1.015',fgCost:'0',commit:'0',reduce:'',cash:'',scenarioRef:''});a.equal(fmt(x.derive(frac.items[0],frac).valuation.extended),'0.34');
const va={reviewer:'Independent',date:'2026-12-28',ref:'MOCK-REVIEW',rationale:'Consider evidence and investigate',investigation:'MOCK-INV'},pa={reviewer:'Ops independent',date:'2026-12-28',ref:'MOCK-OPS',rationale:'Consider options without execution',scenario:'MOCK-SCENARIO'};
a.throws(()=>x.review(d[0],s,{...va,reviewer:d[0].owner},'valuation','now'));a.throws(()=>x.review(d[0],s,{...va,reviewer:s.context.owner},'valuation','now'));a.throws(()=>x.review(d[1],s,{...va,investigation:''},'valuation','now'));a.throws(()=>x.review(d[5],s,{...va,investigation:''},'valuation','now'));a.throws(()=>x.review(d[0],s,{...pa,scenario:''},'planning','now'));a.throws(()=>x.review(d[4],s,pa,'planning','now'));a.throws(()=>x.review(d[0],s,{...va,date:'2026-12-27'},'valuation','now'));
const edited=changed(0,{costRef:'CHANGED'});a.equal(x.status(edited.items[0],edited,'valuation'),'pending');a.equal(x.status(edited.items[0],edited,'planning'),'pending');const inv=n(s);x.invalidateAll(inv,'edit','now');a.equal(inv.items[0].valuationApproval,null);a.equal(inv.items[0].planningApproval,null);a.equal(inv.items[0].history.length,d[0].history.length+2);
const clean=n(s);clean.items=[n(d[0])];Object.assign(clean.gl,{rawGross:'0',rawAllowance:'0',rawNet:'0',fgGross:'5700',fgAllowance:'0',fgNet:'5700'});a.equal(x.pkgStatus(clean),'pending');const pkg={reviewer:'Separate package reviewer',date:'2026-12-28',ref:'MOCK-PKG',rationale:'Scope, independently reported ledger and reviewed item tie'};
a.throws(()=>x.pkgReview(s,pkg,'now'));a.throws(()=>x.pkgReview(clean,{...pkg,reviewer:clean.context.owner},'now'));x.pkgReview(clean,pkg,'now');a.equal(x.pkgStatus(clean),'reviewed');
const gl=n(clean);gl.gl.fgNet='5700.01';a.equal(x.pkgStatus(gl),'hold');a.equal(x.aggregate(gl).metrics,null);
const glRef=n(clean);glRef.gl.ref='NEW';a.equal(x.pkgStatus(glRef),'pending');x.invalidatePackage(glRef,'edited','now');a.equal(glRef.packageApproval,null);
const cover=n(clean);cover.context.coverage='no';a.equal(x.pkgStatus(cover),'hold');a.equal(x.aggregate(cover).metrics,null);
const metric=n(clean);metric.gl.cogs='0';a.equal(x.aggregate(metric).metrics.dio,null);metric.gl.comparable='no';a.equal(x.aggregate(metric).metrics,null);
a.deepEqual(n(x.validate(n(s))),n(s));a.deepEqual(n(x.validate(n(clean))),n(clean));a.throws(()=>x.validate({...s,mode:'wrong'}));a.equal(x.usd(''),null);a.equal(x.usd('0.001'),null);a.equal(fmt(x.usd('0')),'0.00');
if(process.argv[3]){const p=load(process.argv[3]);a.equal(p.MODE,'private');a.equal(p.initial().items.length,0);a.deepEqual(n(p.validate(n(p.empty()))),n(p.empty()));a.throws(()=>p.validate(n(s)));a.equal(p.pkgStatus(p.empty()),'hold')}
console.log('PASS: nine item valuation/planning scenarios, recorded and independently tied class GL, offsetting item errors, ages, zero/missing/invalid inputs, rounding, raw versus finished-goods ceiling, prior allowance/no reversal, reorder/MOQ and recovery limits, separately gated reviews, scoped inventory days, change invalidation and snapshot checks.'+(process.argv[3]?' Blank private mode passed.':''));
