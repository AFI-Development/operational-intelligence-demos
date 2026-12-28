import {readFileSync} from 'node:fs';
import {strict as a} from 'node:assert';
import vm from 'node:vm';
const file=process.argv[2]||new URL('./ai-bookkeeping-exception-triage-demo.html',import.meta.url);
function load(file){const ctx=vm.createContext({Intl});const html=readFileSync(file,'utf8');vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1]+';globalThis.api={MODE,FIXTURES,SOURCES,GATES,initial,empty,makeIssue,addTo,apply,priority,late,sorted,tally,readiness,snapshot,restore,money,dateOK}',ctx);return ctx.api;}
const x=load(file), normal=x=>JSON.parse(JSON.stringify(x)),time='2026-12-10T12:00:00.000Z';
const st=x.initial();a.equal(st.issues.length,12);a.deepEqual(normal(x.tally(st.issues,st.context.asOf)),{open:11,blockers:4,overdue:4,resolved:1});a.equal(x.readiness(st).eligible,false);a.equal(x.sorted(st.issues.filter(y=>y.status!=='resolved'),st.context.asOf)[0].id,'EX-004');a.equal(x.money(''),null);a.equal(x.money('0'),0);a.equal(x.money('12.03'),1203);a.throws(()=>x.money('-1'));a.throws(()=>x.money('0.001'));a.ok(!x.dateOK('2026-02-30'));a.ok(x.dateOK('2026-02-28'));a.throws(()=>x.addTo(st,x.FIXTURES[0],'Demo intake',time),/already/);a.throws(()=>x.apply(st,'EX-003','pass',{actor:'R',note:'N',ref:'R'},time),/not allowed/);
const fresh=x.empty();fresh.context={entity:'Synthetic',period:'2026-11',asOf:'2026-12-10',coordinator:'Coord'};for(const [k] of x.GATES)fresh.gates[k]={checked:true,ref:'mock-'+k};a.equal(x.readiness(fresh).eligible,true);
x.addTo(fresh,x.FIXTURES[0],'Intake',time);a.equal(x.readiness(fresh).eligible,false);a.equal(fresh.gates.final.checked,false);
const p=(actor,extra={})=>({actor,note:'Fixture narrative',ref:'Fixture ref',...extra});
const act=(k,actor,extra)=>x.apply(fresh,'EX-001',k,p(actor,extra),time);
act('assign','Coord',{owner:'Owner',due:'2026-12-09'});a.ok(x.late(fresh.issues[0],fresh.context.asOf));
act('request','Owner');act('receive','Owner');act('propose','Owner',{disposition:'correct'});a.throws(()=>act('approve',' owner '),/differ/);act('approve','Reviewer');a.throws(()=>act('pass','Reviewer'),/differ/);a.throws(()=>act('fail','Owner'),/differ/);act('fail','Retester');a.equal(fresh.issues[0].status,'reopened');a.equal(fresh.issues[0].proposal,null);
act('propose','Owner',{disposition:'nochange'});act('reject','Reviewer');a.equal(fresh.issues[0].status,'reopened');act('propose','Owner',{disposition:'correct'});act('approve','Reviewer');act('pass','Retester');a.equal(fresh.issues[0].status,'resolved');a.equal(x.late(fresh.issues[0],fresh.context.asOf),false);a.equal(x.readiness(fresh).eligible,false);fresh.gates.final={checked:true,ref:'Final evidence'};a.equal(x.readiness(fresh).eligible,true);
act('reopen','Coordinator');a.equal(fresh.issues[0].status,'reopened');a.equal(x.readiness(fresh).eligible,false);a.equal(fresh.gates.final.checked,false);
const round=x.restore(normal(x.snapshot(st)));a.deepEqual(normal(round),normal(st));const tampered=normal(x.snapshot(st));tampered.issues[9].history.find(e=>e.action==='pass').actor='Demo reviewer';a.throws(()=>x.restore(tampered),/differ/);
const wrong=normal(x.snapshot(st));wrong.mode='private';a.throws(()=>x.restore(wrong),/wrong mode/);
if(process.argv[3]){const z=load(process.argv[3]);a.equal(z.MODE,'private');a.equal(z.FIXTURES.length,0);const s=z.initial();a.equal(s.issues.length,0);a.equal(z.readiness(s).eligible,false);a.deepEqual(normal(z.restore(normal(z.snapshot(s)))),normal(s));}
console.log('PASS: synthetic queue, priority and due-date rules, duplicate prevention, state transitions, role separation, failed retest, reopening, readiness, snapshot replay and invalid import, blank private master.');
