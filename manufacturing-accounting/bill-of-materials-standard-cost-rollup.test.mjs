import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./bill-of-materials-standard-cost-rollup-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,FIXTURE,empty,blank,calculate,format,decimal,sum3,comparison,status,signature,review,invalidateAll,totals,initial,validate}',ctx);return ctx.api}
const x=load(file),n=o=>JSON.parse(JSON.stringify(o)),s=x.initial(),items=s.items,by=sku=>items.find(c=>c.sku===sku);
const expect=[
 ['8.0000','0.0000','0.0000','8.0000','calculable'],['0.5000','0.0000','0.0000','0.5000','calculable'],
 ['2.0000','0.0000','0.0000','2.0000','calculable'],['3.0000','0.0000','0.0000','3.0000','calculable'],
 ['10.0000','5.0000','4.0000','19.0000','reviewed'],['5.0000','4.0000','2.0000','11.0000','calculable'],
 ['19.0000','24.0000','14.0000','57.0000','reviewed'],['13.0000','15.0000','10.0000','38.0000','calculable']
];
for(let i=0;i<expect.length;i++){const c=items[i],r=x.calculate(s,c.id);a.ok(r.cost,c.sku+': '+r.issues);a.deepEqual([x.format(r.cost.material,4),x.format(r.cost.labor,4),x.format(r.cost.overhead,4),x.format(x.sum3(r.cost),4),x.status(c,s)],expect[i],c.sku)}
for(const c of items.slice(8)){a.equal(x.calculate(s,c.id).cost,null,c.sku);a.equal(x.status(c,s),'hold')}
a.deepEqual(n(x.totals(s)),{count:12,calculable:6,hold:4,reviewed:2});
const root=by('FG-MOUNT'),bracket=by('SUB-BRACKET'),pad=by('SUB-PADKIT'),lite=by('FG-MOUNT-LITE');
a.equal(x.format(x.calculate(s,bracket.id).components[0].quantity,6),'10.000000');
a.equal(x.format(x.calculate(s,pad.id).components[0].quantity,6),'12.500000');
a.equal(x.format(x.calculate(s,root.id).components[2].quantity,6),'4.000000');
a.equal(x.format(x.sum3(x.calculate(s,root.id).componentBatch),4),'136.0000');
a.equal(x.format(x.sum3(x.calculate(s,root.id).direct),4),'92.0000');
a.equal(x.format(x.comparison(root,x.calculate(s,root.id)).delta,2),'2.00');
a.equal(x.format(x.comparison(root,x.calculate(s,root.id)).pct,2),'3.64');
a.equal(x.format(x.comparison(lite,x.calculate(s,lite.id)).delta,2),'−2.00');
a.ok(x.calculate(s,by('FG-CYCLE').id).issues.some(v=>v.includes('Circular BOM')));
a.ok(x.calculate(s,by('FG-INCOMP').id).issues.some(v=>v.includes('Purchased cost')));
a.ok(x.calculate(s,by('FG-BAD-UOM').id).issues.some(v=>v.includes('revision or base unit mismatch')));
function modified(sku,patch){const q=n(s);Object.assign(q.items.find(c=>c.sku===sku),patch);return q}
function held(sku,patch,affected=sku){const q=modified(sku,patch);a.equal(x.calculate(q,by(affected).id).cost,null,sku)}
held('SUB-BRACKET',{batch:'0'},'FG-MOUNT');
held('RM-PLATE',{from:'2027-01-01'},'FG-MOUNT');
held('RM-PLATE',{to:'2026-12-27'},'FG-MOUNT');
held('RM-PLATE',{priceRef:''},'FG-MOUNT');
held('RM-PLATE',{price:'-1'},'FG-MOUNT');
held('RM-PLATE',{price:'0.00001'},'FG-MOUNT');
held('SUB-BRACKET',{components:[{...bracket.components[0],scrap:'100'},bracket.components[1]]},'FG-MOUNT');
held('SUB-BRACKET',{components:[{...bracket.components[0],factor:'2'},bracket.components[1]]},'FG-MOUNT');
held('SUB-BRACKET',{components:[{...bracket.components[0],child:'GHOST'},bracket.components[1]]},'FG-MOUNT');
held('SUB-BRACKET',{components:[...bracket.components,bracket.components[0]]},'FG-MOUNT');
held('SUB-BRACKET',{runLabor:''},'FG-MOUNT');
held('SUB-BRACKET',{ohRef:''},'FG-MOUNT');
held('RM-BOLT',{sku:'RM-PLATE'},'FG-MOUNT');
held('RM-PLATE',{baselineType:'new item',baseline:'8'},'FG-MOUNT');
let zero=modified('RM-PLATE',{baseline:'0'});a.equal(x.comparison(zero.items[0],x.calculate(zero,zero.items[0].id)).pct,null);
let newitem=modified('RM-PLATE',{baselineType:'new item',baseline:''});a.equal(x.comparison(newitem.items[0],x.calculate(newitem,newitem.items[0].id)).baseline,null);
let changed=modified('RM-PLATE',{price:'9'});a.equal(x.format(x.sum3(x.calculate(changed,root.id).cost),2),'58.00');a.equal(x.status(changed.items[6],changed),'calculable');a.equal(x.status(changed.items[4],changed),'calculable');
const ap={reviewer:'Independent',ref:'MOCK-REVIEW',date:'2026-12-28',rationale:'Documented proposal review'};
a.throws(()=>x.review(root,s,{...ap,reviewer:' mock cost accountant '},'now'));
a.throws(()=>x.review(root,s,{...ap,reviewer:by('RM-PLATE').owner.toUpperCase()},'now'));
a.throws(()=>x.review(root,s,{...ap,date:'2026-12-27'},'now'));
a.throws(()=>x.review(by('FG-CYCLE'),s,ap,'now'));
a.equal(x.status(x.review(lite,s,ap,'now'),s),'reviewed');
const invalid=n(s);x.invalidateAll(invalid,'Changed','now');a.equal(x.status(invalid.items[6],invalid),'calculable');a.equal(invalid.items[6].history.length,root.history.length+1);
const context=n(s);context.context.policy='CHANGED';a.equal(x.status(context.items[6],context),'calculable');
a.deepEqual(n(x.validate(n(s))),n(s));a.throws(()=>x.validate({...s,mode:'other'}));
a.equal(x.format(x.decimal('0.005'),2),'0.01');a.equal(x.decimal(''),null);a.equal(x.format(x.decimal('0'),2),'0.00');
// Exact fractional cost: $1 material across a 3-good-unit batch remains 1/3 internally.
let frac=modified('RM-PLATE',{price:'1'});Object.assign(frac.items[4],{batch:'3',components:[{...bracket.components[0],qty:'1',scrap:'0'}],setupLabor:'0',runLabor:'0',setupMachine:'0',runMachine:'0',fixedOH:'0'});
let rr=x.calculate(frac,bracket.id);a.deepEqual([...rr.cost.material],[1n,3n]);a.equal(x.format(x.sum3(rr.cost),6),'0.333333');
// Twelve nested levels are allowed, the thirteenth must be held.
const chain=n(s);chain.items=[n(items[0])];chain.items[0].sku='DEP-0';chain.items[0].id='BM-01';for(let i=1;i<=12;i++){const q=n(bracket);q.id='BM-'+String(i+1).padStart(2,'0');q.sku='DEP-'+i;q.components=[{...q.components[0],child:'DEP-'+(i-1),qty:'1',scrap:'0'}];chain.items.push(q)}
a.ok(x.calculate(chain,'BM-12').cost);a.equal(x.calculate(chain,'BM-13').cost,null);a.ok(x.calculate(chain,'BM-13').issues.some(v=>v.includes('Maximum nesting')));
a.equal(x.status({...root,approval:{...root.approval,signature:'WRONG'}},s),'calculable');
const malformed=n(s);malformed.items[0].components=Array(13).fill(bracket.components[0]);a.throws(()=>x.validate(malformed));
if(process.argv[3]){const p=load(process.argv[3]);a.equal(p.MODE,'private');a.equal(p.FIXTURE.length,0);a.equal(p.initial().items.length,0);a.deepEqual(n(p.validate(n(p.empty()))),n(p.empty()));}
console.log('PASS: 12 fictional item outcomes, exact fractional BOM roll-up, multilevel material/labor/overhead, batch and setup trace, scrap/yield and UOM, ERP baseline, invalid structures/rates/dates, circular dependencies, role separation, dependency edit invalidation, snapshots.'+(process.argv[3]?' Blank private mode passed.':''));
