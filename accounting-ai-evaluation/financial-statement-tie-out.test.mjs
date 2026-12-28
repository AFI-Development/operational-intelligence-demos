import {readFileSync} from 'node:fs';
import {strict as a} from 'node:assert';
import vm from 'node:vm';
const file=process.argv[2]||new URL('./financial-statement-integrity-tie-out-demo.html',import.meta.url);
function load(file){const html=readFileSync(file,'utf8');const ctx=vm.createContext({Intl});vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,DATA,fields,checks,cents,evaluate,tally,scenarioValues,blankValues,allowed,makeExport,state}',ctx);return ctx.api;}
const x=load(file);const {checks,cents,evaluate,tally,scenarioValues,blankValues,allowed,makeExport,state,fields}=x;
const normal=x=>JSON.parse(JSON.stringify(x));
a.equal(checks.length,38);a.equal(new Set(checks.map(c=>c.id)).size,38);a.equal(new Set(fields.map(f=>f.key)).size,fields.length);
for(const c of checks)for(const [k,v] of [...c.lhs,...c.rhs]){a.ok(fields.some(f=>f.key===k));a.ok([1,-1].includes(v));}
const ids=(scenario,status)=>normal(checks.filter(c=>evaluate(c,scenarioValues(scenario)).status===status).map(c=>c.id));
a.deepEqual(normal(tally(scenarioValues('baseline'))),{match:38,mismatch:0,missing:0});
a.deepEqual(ids('offset','mismatch'),['FS-14','FS-15']);
a.deepEqual(ids('cash','mismatch'),['FS-33','FS-35']);
a.deepEqual(ids('equity','mismatch'),['FS-11','FS-21','FS-26']);
a.deepEqual(ids('missing','missing'),['FS-26','FS-35']);
a.deepEqual(normal(tally(scenarioValues('combined'))),{match:31,mismatch:5,missing:2});
a.deepEqual(normal(tally(blankValues())),{match:0,mismatch:0,missing:38});
a.equal(cents('0'),0);a.equal(cents('-1.01'),-101);a.equal(cents('0.03'),3);
for(const v of ['','1,000','0.001','NaN','1e2','-','Infinity'])a.equal(cents(v),null);
const base=scenarioValues('baseline');base['closing.cash']='44700.01';a.equal(evaluate(checks.find(c=>c.id==='FS-38'),base).diff,-1);
a.ok(!allowed('missing','review'));a.ok(!allowed('missing','proposed'));a.ok(!allowed('mismatch','review'));a.ok(allowed('match','review'));a.ok(allowed('mismatch','investigate'));
const exp=makeExport(state);a.equal(exp.tests.length,38);a.equal(exp.sourceInputsUSD['closing.cash'],'44700');a.equal(exp.tests[0].l,28300000);a.equal(exp.tests[0].r,28300000);
if(process.argv[3]){const p=load(process.argv[3]);a.equal(p.MODE,'private');a.equal(Object.keys(p.DATA.baseline).length,0);a.equal(p.DATA.scenarios.length,0);a.deepEqual(normal(p.tally(p.state.values)),{match:0,mismatch:0,missing:38});a.equal(p.makeExport(p.state).tests.length,38);a.deepEqual(normal(p.checks),normal(checks));}
console.log('PASS: '+fields.length+' source fields; 38 unique checks and six scenario fixtures; offsetting errors; missing vs zero; cent rounding; disposition gate; export structure; private blank template (if provided).');
