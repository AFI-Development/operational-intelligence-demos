import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./manufacturing-overhead-allocation-absorption-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,DEMO,empty,blankDept,blankShared,deriveShared,deriveDept,format,usd,decimal,deptSig,status,review,invalidateAll,invalidatePackage,totals,aggregate,pkgStatus,pkgReview,initial,validate}',ctx);return ctx.api}
const x=load(file),n=o=>JSON.parse(JSON.stringify(o)),s=x.initial(),d=s.departments,fmt=(r,p=2)=>x.format(r,p);
a.deepEqual(n(x.totals(s)),{count:3,pending:1,hold:1,reviewed:1});
const expected=[
 ['reviewed','6720.00','15240.00','7160.00','15710.00','6.7200','12.7000','7392.00','13970.00','−232.00','1740.00','1508.00','91.67'],
 ['pending','3360.00','7800.00','3612.00','8252.00','4.2000','7.8000','4410.00','8190.00','−798.00','62.00','−736.00','105.00'],
 ['hold','1920.00','3360.00','1948.00','3608.00','3.2000','5.6000','1440.00','2520.00','508.00','1088.00','1596.00','75.00']
];
for(const [i,e] of expected.entries()){const q=x.deriveDept(d[i],s),r=q.result;a.ok(r);a.deepEqual([x.status(d[i],s),...['budgetVar','budgetFixed','actualVar','actualFixed'].map(k=>fmt(r.pool[k])),fmt(r.vr,4),fmt(r.fr,4),...['appliedVar','appliedFixed','underVar','underFixed','net','util'].map(k=>fmt(r[k]))],e);a.equal(fmt(r.residual),'0.00')}
const m=x.deriveDept(d[0],s).result,a0=x.deriveDept(d[1],s).result,f=x.deriveDept(d[2],s);
a.deepEqual([fmt(m.varSpending),fmt(m.varRound),fmt(m.fixedSpending),fmt(m.fixedVolume),fmt(m.fixedRound)],['−232.00','0.00','470.00','1270.00','0.00']);
a.deepEqual([fmt(a0.fixedSpending),fmt(a0.fixedVolume),fmt(a0.varSpending)],['452.00','−390.00','−798.00']);
a.equal(a0.capacity,true);a.deepEqual(n(f.jobs.map(j=>[fmt(j.vdiff),fmt(j.fdiff)])),[['−5.00','0.00'],['5.00','0.00']]);a.ok(f.issues.some(v=>v.includes('recorded job cost')));
const sh=x.deriveShared(s.shared[0],s);a.equal(sh.issues.length,0);a.equal(fmt(sh.allocations[d[0].id].budgetVar),'720.00');a.equal(fmt(sh.allocations[d[1].id].actualFixed),'882.00');a.equal(fmt(sh.allocations[d[2].id].actualVar),'198.00');
const fac=x.deriveShared(s.shared[1],s);a.equal(fmt(fac.allocations[d[0].id].budgetFixed),'1800.00');
const pkg=x.aggregate(s);a.deepEqual([fmt(pkg.actualVar),fmt(pkg.actualFixed),fmt(pkg.av),fmt(pkg.af),fmt(pkg.net),fmt(pkg.glNet)],['12720.00','27570.00','13242.00','24680.00','2368.00','2368.00']);
a.ok(pkg.rows.every(v=>fmt(v.residual,4)==='0.0000'));a.equal(x.pkgStatus(s),'hold'); // equal/opposite job errors do not net away.
function changed(i,patch){const q=n(s);Object.assign(q.departments[i],patch);return q}
function held(i,patch,term,blocked=false){const q=changed(i,patch),r=x.deriveDept(q.departments[i],q);a.equal(x.status(q.departments[i],q),'hold');if(term)a.ok(r.issues.some(v=>v.includes(term)),r.issues.join('; '));if(blocked)a.equal(r.result,null)}
held(0,{normal:'0'},'capacity',true);held(0,{planned:''},'capacity',true);held(0,{actualFixed:''},'numeric',true);held(0,{actualFixed:'0.001'},'numeric',true);
held(0,{observed:'1101'},'driver control');held(0,{driver:'labor hours'},'does not match');held(0,{costGroup:d[1].costGroup},'Duplicate source');held(0,{pool:d[1].pool},'Duplicate pool');
held(0,{jobs:[{...d[0].jobs[0],date:'2026-12-29'},d[0].jobs[1]]},'outside');held(0,{jobs:[{...d[0].jobs[0],line:d[1].jobs[0].line},d[0].jobs[1]]},'Duplicate');
held(0,{jobs:[{...d[0].jobs[0],recordedFixed:''},d[0].jobs[1]]},'Invalid job numeric',true);
held(0,{jobs:[{...d[0].jobs[0],qty:'0'},d[0].jobs[1]]},'Positive job driver',true);
const shareBad=n(s);shareBad.shared[0].shares[0].actual='51';a.ok(x.deriveShared(shareBad.shared[0],shareBad).issues.some(v=>v.includes('Actual share total')));a.equal(x.deriveDept(shareBad.departments[0],shareBad).result,null);a.equal(x.aggregate(shareBad).net,null);
const shareMissing=n(s);shareMissing.shared[0].shares.pop();a.equal(x.deriveShared(shareMissing.shared[0],shareMissing).allocations,null);
const shareZero=n(s);shareZero.shared[0].actualDriver='0';a.equal(x.deriveShared(shareZero.shared[0],shareZero).allocations,null);
const shareDuplicate=n(s);shareDuplicate.shared[0].shares[0].dept='ASM';a.equal(x.deriveShared(shareDuplicate.shared[0],shareDuplicate).allocations,null);
const ap={reviewer:'Independent',date:'2026-12-28',ref:'MOCK-REVIEW',rationale:'Verify cost and activity',investigation:'MOCK-INV'};
a.throws(()=>x.review(d[0],s,{...ap,reviewer:s.shared[0].owner},'now'));a.throws(()=>x.review(d[0],s,{...ap,reviewer:d[0].owner},'now'));a.throws(()=>x.review(d[1],s,{...ap,investigation:''},'now'));a.throws(()=>x.review(d[2],s,ap,'now'));a.throws(()=>x.review(d[1],s,{...ap,date:'2026-12-27'},'now'));
const cap=n(s);cap.context.threshold='999999';a.equal(x.deriveDept(cap.departments[1],cap).result.material,false);a.throws(()=>x.review(cap.departments[1],cap,{...ap,investigation:''},'now'));
const idle=changed(0,{observed:'0',jobs:[],idleRef:'MOCK-IDLE'});const ir=x.deriveDept(idle.departments[0],idle);a.equal(x.status(idle.departments[0],idle),'pending');a.equal(fmt(ir.result.net),'22870.00');a.equal(ir.result.capacity,true);idle.departments[0].idleRef='';a.equal(x.status(idle.departments[0],idle),'hold');
a.equal(x.status({...d[0],basisRef:'EDITED'},s),'pending');const mod=n(s);mod.shared[0].policyRef='CHANGED';a.equal(x.status(mod.departments[0],mod),'pending');
const inv=n(s);x.invalidateAll(inv,'edited','now');a.equal(x.status(inv.departments[0],inv),'pending');a.equal(inv.departments[0].history.length,d[0].history.length+1);
const clean=n(s);clean.departments[2].jobs[0].recordedVar='800';clean.departments[2].jobs[1].recordedVar='640';clean.departments[1]=x.review(clean.departments[1],clean,ap,'now');clean.departments[2]=x.review(clean.departments[2],clean,ap,'now');
a.equal(x.pkgStatus(clean),'pending');
const pa={reviewer:'Facility reviewer',date:'2026-12-28',ref:'MOCK-PKG',rationale:'Scope, allocations, GL and reviewed jobs reconciled'};
a.throws(()=>x.pkgReview(s,pa,'now'));a.throws(()=>x.pkgReview(clean,{...pa,reviewer:clean.shared[0].owner},'now'));
x.pkgReview(clean,pa,'now');a.equal(x.pkgStatus(clean),'reviewed');
const gl=n(clean);gl.gl.appliedVar='13242.01';a.equal(x.pkgStatus(gl),'hold');a.equal(fmt(x.aggregate(gl).rows.find(z=>z.label==='Recorded applied variable vs GL').residual),'−0.01');
const missing=n(clean);missing.context.coverage='no';a.equal(x.pkgStatus(missing),'hold');const re=n(clean);re.gl.ref='NEW';a.equal(x.pkgStatus(re),'pending');x.invalidatePackage(re,'changed','now');a.equal(re.packageApproval,null);
a.deepEqual(n(x.validate(n(s))),n(s));a.deepEqual(n(x.validate(n(clean))),n(clean));a.throws(()=>x.validate({...s,mode:'wrong'}));
// Exact $1 variable budget at 3 hours: 1/3 per hour, rounded separately to $0.33 per job, $0.01 residual.
const frac=n(s);frac.shared=[];frac.departments=[{...n(d[0]),budgetVar:'1',budgetFixed:'0',actualVar:'1',actualFixed:'0',planned:'3',normal:'3',observed:'3',jobs:[0,1,2].map(i=>({...n(d[0].jobs[0]),line:'FR-'+i,job:'FRACTION-'+i,qty:'1',recordedVar:'0.33',recordedFixed:'0'}))}];const rr=x.deriveDept(frac.departments[0],frac).result;a.deepEqual([...rr.vr],[1n,3n]);a.equal(fmt(rr.appliedVar),'0.99');a.equal(fmt(rr.varSpending),'0.00');a.equal(fmt(rr.varRound),'0.01');a.equal(fmt(rr.net),'0.01');a.equal(fmt(rr.residual),'0.00');
const third=n(s);third.shared[0].budgetVar='0.01';third.shared[0].budgetDriver='3';third.shared[0].shares=third.shared[0].shares.map(z=>({...z,budget:'1'}));const tr=x.deriveShared(third.shared[0],third);a.deepEqual([...tr.allocations[d[0].id].budgetVar],[1n,300n]);a.equal(x.aggregate(third).rows.find(z=>z.label==='Budget variable source vs allocated').residual[0],0n);
a.equal(x.usd(''),null);a.equal(fmt(x.usd('0')),'0.00');a.equal(x.usd('0.001'),null);a.equal(fmt(x.decimal('0.005')),'0.01');
if(process.argv[3]){const q=load(process.argv[3]);a.equal(q.MODE,'private');a.equal(q.initial().departments.length,0);a.equal(q.initial().shared.length,0);a.deepEqual(n(q.validate(n(q.empty()))),n(q.empty()));a.equal(q.pkgStatus(q.empty()),'hold')}
console.log('PASS: three departmental rates and absorption bridges, two shared pools, six job lines, exact cost redistribution and rounding, normal capacity / idle / overcapacity, offsetting job errors despite aggregate GL tie, invalid rates/duplicates/driver/evidence gates, independent department and facility reviews, scope invalidation and snapshots.'+(process.argv[3]?' Blank private mode passed.':''));
