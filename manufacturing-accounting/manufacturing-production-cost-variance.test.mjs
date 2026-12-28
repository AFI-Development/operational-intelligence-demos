import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./manufacturing-production-cost-variance-analysis-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,FIXTURE,empty,blank,derive,format,decimal,signature,status,review,invalidateAll,totals,initial,validate}',ctx);return ctx.api}
const x=load(file),n=o=>JSON.parse(JSON.stringify(o)),s=x.initial(),c=s.runs,fmt=(r,d=2)=>x.format(r,d);
a.deepEqual(n(x.totals(s)),{count:9,pending:2,hold:6,reviewed:1});
const expected=[['reviewed','2280.00','2479.30','199.30'],['pending','760.00','760.00','0.00'],['pending','2280.00','2198.00','−82.00'],['hold',null,null,null],['hold','2280.00','2479.30','199.30'],['hold','2280.00','2479.30','199.30'],['hold',null,null,null],['hold','2280.00','2479.30','199.30'],['hold','2280.00','2479.30','199.30']];
for(const [i,row] of expected.entries()){const r=x.derive(c[i],s);a.deepEqual([x.status(c[i],s),r.bridge?fmt(r.bridge.std):null,r.bridge?fmt(r.bridge.actual):null,r.bridge?fmt(r.bridge.total):null],row,c[i].id)}
const r=x.derive(c[0],s),b=r.bridge;
a.deepEqual(n(Object.fromEntries(Object.entries(b.v).map(([k,v])=>[k,fmt(v)]))),{inputPrice:'30.80',inputUsage:'16.50',laborRate:'22.00',laborEfficiency:'60.00',varSpending:'16.00',varEfficiency:'24.00',fixedSpending:'10.00',fixedVolume:'20.00'});
a.deepEqual(n(r.lines.map(l=>[fmt(l.allowed),fmt(l.price),fmt(l.usage)])),[['40.00','20.50','19.00'],['40.00','7.80','−11.00'],['40.00','4.20','6.00'],['80.00','−1.70','2.50']]);
a.deepEqual(n(b.split.map(row=>[fmt(row.std),fmt(row.actual)])),[['1360.00','1407.30'],['600.00','682.00'],['240.00','280.00'],['80.00','110.00']]);
a.equal(fmt(b.stdUnit),'57.00');a.equal(fmt(b.actualUnit,4),'61.9825');a.equal(fmt(b.pct),'8.74');
a.equal(fmt(b.ledgerResidual),'0.00');a.equal(fmt(b.bridgeResidual),'0.00');a.equal(fmt(b.standard),'0.00');a.equal(fmt(b.budgetResidual),'0.00');a.equal(r.material,true);
a.equal(fmt(x.derive(c[4],s).bridge.ledgerResidual),'1.00');
a.equal(fmt(x.derive(c[7],s).bridge.budgetResidual),'−2.00');
a.equal(fmt(x.derive(c[8],s).bridge.standard),'0.50');
a.equal(x.derive(c[1],s).material,false);
a.deepEqual(n(Object.fromEntries(Object.entries(x.derive(c[2],s).bridge.v).map(([k,v])=>[k,fmt(v)]))),{inputPrice:'−40.00',inputUsage:'0.00',laborRate:'0.00',laborEfficiency:'−30.00',varSpending:'0.00',varEfficiency:'−12.00',fixedSpending:'0.00',fixedVolume:'0.00'});
function hold(patch,i=0,term=''){const q={...c[i],...patch},d=x.derive(q,s);a.equal(x.status(q,s,d),'hold');if(term)a.ok(d.issues.some(z=>z.includes(term)),d.issues.join('; '))}
hold({actualDriver:'9'},1,'Labor-based OH');hold({actualLaborHours:'0'},0,'zero hours');hold({date:'2026-11-30'},0,'period');hold({ledgerRef:''},0,'evidence');hold({reportedStd:''},0,'blanks');hold({produced:'0'},0,'positive');hold({planned:'0'},0,'positive');hold({stdRevision:'R2'},0,'revision');hold({basis:'mixed products / pool'},0,'scope');hold({lines:[...c[0].lines,c[0].lines[0]]},0,'Duplicate component');hold({lines:[{...c[0].lines[0],aq:'0'},...c[0].lines.slice(1)]},0,'zero consumed');hold({lines:[{...c[0].lines[0],ref:''},...c[0].lines.slice(1)]},0,'evidence');
a.equal(x.status(c[0],{...s,runs:[...c,{...c[0],run:' run-001 '}]}),'hold');
const ap={reviewer:'Independent',date:'2026-12-28',ref:'MOCK-REVIEW',rationale:'Investigated',action:'Assign owner',investigation:'MOCK-INV'};
a.throws(()=>x.review(c[0],s,{...ap,reviewer:' mock controller '},'now'));
a.throws(()=>x.review(c[0],s,{...ap,reviewer:c[0].owner.toUpperCase()},'now'));
a.throws(()=>x.review(c[0],s,{...ap,investigation:''},'now'));
a.throws(()=>x.review(c[0],s,{...ap,date:'2026-12-27'},'now'));
a.throws(()=>x.review(c[4],s,ap,'now'));
a.equal(x.status(x.review(c[1],s,{...ap,investigation:''},'now'),s),'reviewed');
a.equal(x.status({...c[0],stdRef:'EDITED'},s),'pending');
a.equal(x.status(c[0],{...s,context:{...s.context,threshold:'500'}}),'pending');
const inv=n(s);x.invalidateAll(inv,'Changed','now');a.equal(x.status(inv.runs[0],inv),'pending');a.equal(inv.runs[0].history.length,c[0].history.length+1);
a.equal(x.derive(c[2],{...s,context:{...s.context,threshold:'82'}}).material,true);
a.equal(x.derive(c[2],{...s,context:{...s.context,threshold:'82.01'}}).material,false);
a.equal(x.derive(c[1],{...s,context:{...s.context,threshold:'0'}}).material,false);
a.deepEqual(n(x.validate(n(s))),n(s));a.throws(()=>x.validate({...s,mode:'other'}));
const malformed=n(s);malformed.runs[0].lines=Array(17).fill(c[0].lines[0]);a.throws(()=>x.validate(malformed));
a.equal(x.decimal(''),null);a.equal(fmt(x.decimal('0.005')),'0.01');
// Fractional quantities: nonzero exact residual can be less than a displayed cent; still held.
const half=n(c[1]);half.produced='2.5';half.planned='2.5';half.actualLaborHours='1.25';half.actualLaborCost='25';half.actualDriver='1.25';half.actualVar='15';half.ledger='95';half.lines=[{...half.lines[0],aq:'2.5',actual:'47.5'},{...half.lines[1],aq:'2.5',actual:'7.5'}];a.equal(x.status(half,s),'pending');a.equal(fmt(x.derive(half,s).bridge.total,4),'0.0000');half.ledger='95.0001';a.equal(x.status(half,s),'hold');
const extra=n(c[1]);extra.lines.push({sku:'RM-EXTRA',kind:'purchased material',unit:'EA',stdQty:'0',stdPrice:'2',aq:'3',actual:'7.50',ref:'MOCK-UNPLANNED'});extra.ledger='767.50';const ed=x.derive(extra,s);a.equal(x.status(extra,s),'pending');a.equal(fmt(ed.bridge.v.inputPrice),'1.50');a.equal(fmt(ed.bridge.v.inputUsage),'6.00');a.equal(fmt(ed.bridge.total),'7.50');
if(process.argv[3]){const p=load(process.argv[3]);a.equal(p.MODE,'private');a.equal(p.FIXTURE.length,0);a.equal(p.initial().runs.length,0);a.deepEqual(n(p.validate(n(p.empty()))),n(p.empty()));}
console.log('PASS: nine fixed production runs, eight variance components, EX-37 stage standard tie, exact component and pool values, favorable and unfavorable signs, independent total/budget ties, materiality, valid scope and revision, labor driver, zero/blank, review segregation and invalidation, fractional precision and local snapshots.'+(process.argv[3]?' Blank private mode passed.':''));
