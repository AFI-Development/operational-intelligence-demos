import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./manufacturing-inventory-variance-adjustment-controls-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,FIXTURE,empty,blank,derive,status,sign,review,invalidate,invalidateDuplicates,totals,initial,validate,integer}',ctx);return ctx.api}
const x=load(file),n=o=>JSON.parse(JSON.stringify(o)),s=x.initial(),c=s.cases;
const expected=[
 ['matched',100,0,0],['approved',95,-5,-1500],['hold',120,0,0],['approved',112,12,9000],
 ['matched',75,0,0],['hold',40,-10,-5000],['hold',42,2,null],['hold',28,-2,null],
 ['hold',44,-1,-500],['approved',35,-25,-26000],['hold',69,-1,-450],['hold',null,null,null],
 ['pending',19,-1,-200],['pending',3,3,1050]
];
for(let i=0;i<c.length;i++){const d=x.derive(c[i],s);a.deepEqual([x.status(c[i],s),d.count,d.delta,d.value],expected[i],c[i].id)}
a.deepEqual(n(x.totals(s)),{count:14,matched:2,hold:7,pending:2,approved:3,plus:10050,minus:-27700,net:-17650,excluded:7});
a.deepEqual(n(x.derive(c[9],s).alloc),[{id:'L1',qty:10,cost:800,value:8000},{id:'L2',qty:15,cost:1200,value:18000}]);
const ap={reviewer:'Independent',ref:'MOCK-REVIEW',date:'2026-12-28',rationale:'Supported cause and offset'};
a.throws(()=>x.review(c[12],s,{...ap,reviewer:' MOCK COUNTER '},'now'));
a.throws(()=>x.review(c[12],s,{...ap,reviewer:'Mock inventory analyst'},'now'));
a.throws(()=>x.review(c[9],s,{...ap,reviewer:c[9].recounter},'now'));
a.throws(()=>x.review(c[12],s,{...ap,date:'2026-12-27'},'now'));
a.throws(()=>x.review(c[6],s,ap,'now'));
a.equal(x.status(x.review(c[12],s,ap,'now'),s),'approved');
a.equal(x.status({...c[1],reasonRef:'EDITED'},s),'pending');
a.equal(x.status(x.invalidate(c[1],'edit','now'),s),'pending');
a.equal(x.invalidate(c[1],'edit','now').history.length,c[1].history.length+1);
a.equal(x.status(c[1],{...s,context:{...s.context,period:'closed'}}),'hold');
a.equal(x.status(c[1],{...s,context:{...s.context,policy:'new policy'}}),'pending');
a.equal(x.status(c[1],{...s,cases:[...c,{...c[1],sku:' rm-200 '}]}),'hold');
const dup=n(s);dup.cases.push({...n(c[1]),sku:' rm-200 '});x.invalidateDuplicates(dup,'now');a.equal(dup.cases[1].approval,null);dup.cases.pop();a.equal(x.status(dup.cases[1],dup),'pending');
a.equal(x.derive({...c[0],observed:''},s).count,null);
a.equal(x.derive({...c[0],observed:'0'},s).delta,-100);
a.equal(x.derive({...c[0],bridge:'-101'},s).count,null);
a.equal(x.derive({...c[0],denominator:'0'},s).count,null);
a.equal(x.derive({...c[0],layers:[...c[0].layers,{...c[0].layers[0]}]},s).layerQty,null);
a.equal(x.derive({...c[0],book:'1',bookValue:'0',observed:'1000000000',numerator:'1000000000'},s).count,null);
a.equal(x.derive({...c[3],recount:'112',recounter:c[3].counter},s).issues.some(v=>v.includes('independent')),true);
a.deepEqual(n(x.validate(n(s))),n(s));a.throws(()=>x.validate({...s,mode:'wrong'}));
if(process.argv[3]){const p=load(process.argv[3]);a.equal(p.MODE,'private');a.equal(p.FIXTURE.length,0);a.equal(p.initial().cases.length,0);a.deepEqual(n(p.validate(n(p.empty()))),n(p.empty()));}
console.log('PASS: 14 fixed synthetic records, quantity, FIFO value, cross-layer allocation, cutoff bridge, UOM, two-sided exposure, exact cents, zero vs blank, duplicate and invalid layers, review independence, recount, cutoff and version invalidation, closed period, binary-safe bounds and snapshot.'+(process.argv[3]?' Blank private mode passed.':''));
