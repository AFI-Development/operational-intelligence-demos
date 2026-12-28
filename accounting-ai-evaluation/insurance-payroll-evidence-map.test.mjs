import {readFileSync} from 'node:fs';import {strict as a} from 'node:assert';import vm from 'node:vm';
const file=process.argv[2]||new URL('./insurance-payroll-audit-readiness-evidence-map-demo.html',import.meta.url);
function load(f){const ctx=vm.createContext({Intl});vm.runInContext(readFileSync(f,'utf8').match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,FIXTURE,initial,empty,compute,bridge,requestState,contractorState,contractorResolved,validate,cents,dateOK}',ctx);return ctx.api;}
const x=load(file), n=o=>JSON.parse(JSON.stringify(o)), st=x.initial(), t=x.compute(st);
a.equal(t.count,12);a.equal(t.reviewed,4);a.equal(t.na,1);a.equal(t.unresolved,7);a.equal(t.gaps,3);a.equal(t.l.difference,-50000);a.equal(t.v.difference,0);a.equal(t.l.ready,false);a.equal(t.v.ready,true);a.ok(!t.ready);
a.match(x.contractorState(st.contractors[0],st.context),/disposition pending/);a.match(x.contractorState(st.contractors[1],st.context),/date gap/);a.match(x.contractorState(st.contractors[2],st.context),/Missing/);
a.equal(x.cents(''),null);a.equal(x.cents('0'),0);a.equal(x.cents('-1.01',true),-101);a.equal(x.cents('-1.01'),null);a.equal(x.cents('1.001',true),null);a.ok(!x.dateOK('2026-02-30'));
const bad=n(st.payroll);bad.rows[0].reviewed=false;a.equal(x.bridge(bad,'ledger').unsupported,1);a.equal(x.bridge(bad,'ledger').difference,-300000);bad.gross='';a.equal(x.bridge(bad,'ledger').difference,null);
const s=n(st);s.context.submitter='Mock manager';s.context.channel='Mock carrier channel';s.scope.confirmed=true;s.scope.ref='Mock reviewed package';s.payroll.ledger='169500';
for(const r of s.requests){r.scope=r.scope==='Undetermined'?'Required':r.scope;r.status='Reviewed';r.ref='Mock reviewed ref';r.owner='Mock owner';r.note='Mock conclusion';}
for(const c of s.contractors){c.carrierRef='Mock carrier direction';c.note='Mock documented disposition; not coverage confirmation';}
a.equal(x.compute(s).ready,true);a.match(x.contractorState(s.contractors[1],s.context),/date gap/);a.ok(x.contractorResolved(s.contractors[1],s.context));
s.context.reviewer=s.context.preparer;a.ok(!x.compute(s).ready);s.context.reviewer='Other reviewer';s.scope.confirmed=false;a.ok(!x.compute(s).ready);
s.scope.confirmed=true;s.scope.contractors='notapplicable';a.ok(!x.compute(s).ready);
a.deepEqual(n(x.validate(n(st))),n(st));const invalid=n(st);invalid.mode='private';a.throws(()=>x.validate(invalid));const invalid2=n(st);invalid2.requests[0].id='EV-99';a.throws(()=>x.validate(invalid2));
if(process.argv[3]){const p=load(process.argv[3]);a.equal(p.MODE,'private');a.equal(Object.keys(p.FIXTURE).length,0);a.equal(p.initial().requests.length,0);a.ok(!p.compute(p.initial()).ready);a.deepEqual(n(p.validate(n(p.initial()))),n(p.initial()));}
console.log('PASS: fictional and blank states, request counts, signed payroll bridges, missing versus zero, unsupported adjustments, certificate date screening plus carrier disposition, readiness blockers, same-mode snapshot validation.');
