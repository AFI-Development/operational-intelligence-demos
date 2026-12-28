import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./work-in-process-job-cost-reconciliation-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,FIXTURE,empty,blank,derive,money,qty,cents,units,sig,status,review,invalidateAll,invalidatePackage,totals,aggregate,pkgStatus,pkgReview,initial,validate}',ctx);return ctx.api}
const x=load(file),n=o=>JSON.parse(JSON.stringify(o)),s=x.initial(),c=s.jobs;
a.deepEqual(n(x.totals(s)),{count:10,pending:3,hold:6,reviewed:1});
const expected=[['reviewed',0n,247930n,247930n,0n],['pending',100000n,108000n,120000n,88000n],['pending',50000n,0n,0n,50000n],['hold',25000n,35000n,58000n,2000n],['hold',40000n,20000n,0n,60000n],['hold',30000n,18000n,0n,48000n],['hold',20000n,0n,0n,20000n],['hold',0n,10000n,0n,10000n],['hold',10000n,0n,15000n,-5000n],['pending',30000n,30000n,6000n,54000n]];
for(const [i,e] of expected.entries()){const r=x.derive(c[i],s);a.deepEqual([x.status(c[i],s),r.opening,r.inc,r.dec,r.calc],e,c[i].job)}
a.equal(x.derive(c[0],s).totalUnits,400000n);a.equal(x.derive(c[1],s).totalUnits,600000n);
a.equal(x.derive(c[2],s).inactive,69);a.equal(x.derive(c[2],s).aged,true);
a.ok(x.derive(c[3],s).issues.some(v=>v.includes('zero calculated')));
a.ok(x.derive(c[4],s).issues.some(v=>v.includes('authorization')));
a.equal(x.derive(c[5],s).openingResidual,-1000n);
a.equal(x.derive(c[6],s).closingResidual,-15000n);a.equal(x.derive(c[6],s).excluded,1);
a.ok(x.derive(c[7],s).issues.some(v=>v.includes('Duplicate source')));
a.equal(x.derive(c[8],s).closingResidual,-5000n);
const p=x.aggregate(s);a.equal(p.open,305000n);a.equal(p.prior,306000n);a.equal(p.closing,327000n);a.equal(p.reported,347000n);a.equal(p.glClosing,347000n);a.equal(p.glCalculated,347000n);a.equal(x.pkgStatus(s),'hold');
a.deepEqual({...p.gross},{materials:147100n,transferIn:123630n,labor:128700n,overhead:67000n,debitAdj:2500n,completed:440930n,returns:3000n,loss:2000n,creditAdj:1000n});
const residuals=Object.fromEntries(p.rows.map(z=>[z.label,z.residual]));a.equal(residuals['Independent closing subledger vs GL'],0n);a.equal(residuals['GL internal roll-forward'],0n);a.equal(residuals['Material issues to WIP'],-15000n);a.equal(residuals['Applied overhead'],-1500n);a.equal(residuals['Approved credit adjustments'],-1500n);a.equal(residuals['Completed output transfers to FG'],5000n);
function held(i,patch,term){const q={...c[i],...patch},ss={...s,jobs:s.jobs.map((z,j)=>j===i?q:z)},d=x.derive(q,ss);a.equal(x.status(q,ss),'hold');if(term)a.ok(d.issues.some(v=>v.includes(term)),d.issues.join('; '))}
held(0,{closing:'0.01'},'independent ending');
held(0,{opening:'0.01'},'New-period');
held(0,{priorUnits:'1'},'exceed');
held(0,{started:'2026-12-29'},'after period');
held(1,{planned:'60'},'remains open');
held(1,{status:'closed'},'incomplete');
held(2,{priorActivity:''},'Prior-period');
held(1,{opening:''},'blanks');
held(1,{movements:[{...c[1].movements[0],amount:'100.001'},...c[1].movements.slice(1)]},'Invalid movement');
held(1,{movements:[{...c[1].movements[0],kind:'constructor'},...c[1].movements.slice(1)]},'Invalid movement');
held(1,{movements:[{...c[1].movements[0],units:'1'},...c[1].movements.slice(1)]},'Completion units');
held(1,{movements:[...c[1].movements.slice(0,-1),{...c[1].movements.at(-1),units:''}]},'Positive supported');
held(1,{movements:[{...c[1].movements[0],id:c[0].movements[0].id},...c[1].movements.slice(1)]},'Duplicate source');
a.equal(x.status(c[1],{...s,jobs:[...c,{...c[1],job:' j-102 '}]}),'hold');
const ap={reviewer:'Independent',date:'2026-12-28',ref:'MOCK-REV',rationale:'Investigated and tied',ageRef:'MOCK-AGE-OWNER'};
a.throws(()=>x.review(c[2],s,{...ap,ageRef:''},'now'));a.throws(()=>x.review(c[1],s,{...ap,reviewer:' mock close preparer '},'now'));a.throws(()=>x.review(c[1],s,{...ap,reviewer:c[1].owner.toUpperCase()},'now'));a.throws(()=>x.review(c[1],s,{...ap,date:'2026-12-27'},'now'));a.throws(()=>x.review(c[4],s,ap,'now'));a.equal(x.status(x.review(c[2],s,ap,'now'),s),'reviewed');a.equal(x.status({...c[0],closingRef:'CHANGED'},s),'pending');
const t=n(s);x.invalidateAll(t,'edited','now');a.equal(x.status(t.jobs[0],t),'pending');a.equal(t.jobs[0].history.length,c[0].history.length+1);
// Clean independently specified single-job scope: exact opening, gross and closing ties plus independent job review.
const clean=n(s);clean.jobs=[n(c[0])];clean.gl={opening:'0',materials:'171',transferIn:'1236.30',labor:'682',overhead:'390',debitAdj:'0',completed:'2479.30',returns:'0',loss:'0',creditAdj:'0',closing:'0',ref:'MOCK-GL-ONE',mapping:'MOCK-MAPPING'};
a.equal(x.pkgStatus(clean),'pending');
const pa={reviewer:'Package reviewer',date:'2026-12-28',ref:'MOCK-PKG',rationale:'All scope and gross ties verified'};
a.throws(()=>x.pkgReview(s,pa,'now'));a.throws(()=>x.pkgReview(clean,{...pa,reviewer:clean.context.owner},'now'));
x.pkgReview(clean,pa,'now');a.equal(x.pkgStatus(clean),'reviewed');
const cancel=n(clean);cancel.gl.overhead='391';cancel.gl.creditAdj='1';a.equal(x.aggregate(cancel).glCalculated,0n);a.equal(x.pkgStatus(cancel),'hold');a.equal(x.aggregate(cancel).rows.find(z=>z.label==='Independent closing subledger vs GL').residual,0n);
const miss=n(clean);miss.context.coverage='no';a.equal(x.pkgStatus(miss),'hold');
const re=n(clean);re.gl.ref='NEW-EVIDENCE';a.equal(x.pkgStatus(re),'pending');x.invalidatePackage(re,'changed','now');a.equal(re.packageApproval,null);
a.deepEqual(n(x.validate(n(clean))),n(clean));a.deepEqual(n(x.validate(n(s))),n(s));a.throws(()=>x.validate({...s,mode:'wrong'}));
a.equal(x.cents(''),null);a.equal(x.cents('0'),0n);a.equal(x.cents('0.001'),null);a.equal(x.units('0.125'),1250n);a.equal(x.money(-1500n),'−$15.00');
if(process.argv[3]){const q=load(process.argv[3]);a.equal(q.MODE,'private');a.equal(q.FIXTURE.length,0);a.equal(q.initial().jobs.length,0);a.deepEqual(n(q.validate(n(q.empty()))),n(q.empty()));a.equal(q.pkgStatus(q.empty()),'hold')}
console.log('PASS: ten fixed job roll-forwards, completion quantities, findings, inactive WIP, exact cents, gross GL with matching net balance, package and reviewer gates, change invalidation, out-of-period and duplicate source checks, snapshot roundtrip.'+(process.argv[3]?' Blank private mode passed.':''));
