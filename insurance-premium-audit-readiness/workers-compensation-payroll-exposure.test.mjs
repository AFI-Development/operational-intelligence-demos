import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import path from 'node:path';import {fileURLToPath} from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));const demo=process.argv[2]||path.join(base,'workers-compensation-payroll-exposure-reconciliation-demo.html');const privateFile=process.argv[3];let n=0;
function load(file){const html=fs.readFileSync(file,'utf8');const ctx=vm.createContext({});vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);return x=>vm.runInContext(x,ctx);}
const run=load(demo);function test(name,expr){assert.equal(run(expr),true,name);console.log('PASS '+name);n++;}
test('exact decimal cents',`cents('1.01')===101n&&cents('-0.01')===-1n&&cents('1.001')===null&&cents('')===null`);
test('fixture control totals',`(()=>{const a=assess(initial());return a.gross===14000000n&&a.bridge===80000n&&a.payGap===0n&&a.glGap===0n})()`);
test('reviewed partial exposure',`(()=>{const a=assess(initial());return a.reviewed===5&&a.pending===1&&a.held===2&&a.subtotal===11055000n&&a.modeled===null&&!a.ready})()`);
test('group subtotals',`(()=>{const a=assess(initial());return a.groups['["NJ","MOCK-A"]']===5880000n&&a.groups['["NJ","MOCK-B"]']===3550000n&&a.groups['["PA","MOCK-A"]']===925000n&&a.groups['["PA","MOCK-B"]']===700000n})()`);
test('unsupported officer exclusion held',`status(initial(),initial().rows[3],R)==='Held'`);
test('missing classification held',`status(initial(),initial().rows[6],R)==='Held'`);
test('missing gross not zero',`(()=>{const s=initial();s.rows[0].gross='';return assess(s).gross===null&&!assess(s).ready})()`);
test('duplicate segment invalidates both',`(()=>{const s=initial();s.rows[1].source=s.rows[0].source.toLowerCase();return status(s,s.rows[0],R)==='Held'&&status(s,s.rows[1],R)==='Held'})()`);
test('negative modeled exposure held',`(()=>{const s=initial();s.rows[0].adjust='-48001';return recordIssues(s,s.rows[0],R).includes('Negative modeled exposure')})()`);
test('independent payroll control mismatch',`(()=>{const s=initial();s.scope.payroll='139999';return assess(s).payGap===100n&&!assess(s).ready})()`);
test('independent GL control mismatch',`(()=>{const s=initial();s.scope.gl='140799';return assess(s).glGap===100n&&!assess(s).ready})()`);
test('unsupported bridge held even when arithmetic agrees',`(()=>{const s=initial();s.bridges[0].evidence='';return assess(s).glGap===0n&&assess(s).issues.includes('GL bridge items held or awaiting review')})()`);
test('reviewer role separation',`(()=>{const s=initial(),r=s.rows[7];try{reviewRecord(s,r,R,{reviewer:r.owner,date:s.scope.asOf,ref:'X'});return false}catch{return true}})()`);
test('review date boundary',`(()=>{const s=initial(),r=s.rows[7];try{reviewRecord(s,r,R,{reviewer:'Other',date:'2026-12-30',ref:'X'});return false}catch{return true}})()`);
test('snapshot field edit invalidates review',`(()=>{const s=initial();s.rows[0].duties='Changed';return !validReview(s,s.rows[0],R)})()`);
test('scope edit invalidates all reviews',`(()=>{const s=initial();s.scope.instructions='Changed';return assess(s).reviewed===0})()`);
test('round trip',`(()=>{const s=validate(JSON.parse(JSON.stringify(initial())));return assess(s).reviewed===5&&assess(s).subtotal===11055000n})()`);
test('wrong mode rejected',`(()=>{const s=initial();s.mode='private';try{validate(s);return false}catch{return true}})()`);
test('duplicate id rejected',`(()=>{const s=initial();s.rows[1].id=s.rows[0].id;try{validate(s);return false}catch{return true}})()`);
test('resolve holds and independent package review',`(()=>{const s=initial();s.rows[3].adjust='0';s.rows[3].basis='Mock carrier retained';s.rows[6].code='MOCK-A';s.rows[6].duties='MOCK-DUTY-7';for(const r of [s.rows[3],s.rows[6],s.rows[7]])reviewRecord(s,r,R,{reviewer:'Other',date:s.scope.asOf,ref:'X'});if(assess(s).ready)return false;approve(s,{reviewer:'Manager',date:s.scope.asOf,ref:'PACK'},true);return assess(s).ready&&assess(s).modeled===13805000n&&assess(validate(JSON.parse(JSON.stringify(s)))).ready})()`);
test('held package cannot be approved',`(()=>{const s=initial();try{approve(s,{reviewer:'Manager',date:s.scope.asOf,ref:'PACK'},true);return false}catch{return true}})()`);
test('report has scope and no-submission boundary',`report(initial()).includes('No carrier submission')&&report(initial()).includes('$110,550.00')`);
if(privateFile){const p=load(privateFile);assert.equal(p(`initial().mode==='private'&&initial().rows.length===0&&initial().bridges.length===0&&assess(initial()).gross===null&&!assess(initial()).ready`),true);console.log('PASS private blank mode');n++;}
console.log(n+' checks passed');
