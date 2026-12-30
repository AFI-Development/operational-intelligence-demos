import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const cases=[
 {file:'../managed-business-services/Managed_Business_Services_Client_Workspace.html',baseline:'af57476f5197491b5f7b66a210fc80e4e91991e61e0e3ffeed2f35de5b80324d',ids:['extra0','extra1','extra2','extra3','extra4','extra5','extraHours','direct'],outputs:['caprows','scopestatus','fees','economics'],fun:'scenario'},
 {file:'../managed-ap/AP_Aging_Cash_Flow_Planning.html',baseline:'38581bd22d3a671f48434f11e967ffb7beaa913e2298b309669cf0ff4bc505d9',ids:['opening','factor','reserve','outfactor'],outputs:['forecast','chart','scenario'],fun:'recalc'}
];
function load(path){
 const html=readFileSync(path,'utf8'), nodes={};
 for(const m of html.matchAll(/<(?:input|select|[a-z][a-z0-9]*)\b[^>]*\bid="([^"]+)"[^>]*>/gi)){
  const attrs=Object.fromEntries([...m[0].matchAll(/([a-z-]+)="([^"]*)"/g)].map(a=>[a[1],a[2]]));
  let body='',value=attrs.value??'', n={get value(){return value},set value(v){value=String(v)},attrs,labels:[{textContent:m[1]}],events:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},querySelectorAll(){return []},addEventListener(k,f){this.events[k]=f},get innerHTML(){return body},set innerHTML(v){body=String(v)},get textContent(){return body},set textContent(v){body=String(v)},get validity(){let v=Number(this.value),lo=Number(attrs.min),hi=Number(attrs.max),step=Number(attrs.step);return {valid:this.value!==''&&Number.isFinite(v)&&v>=lo&&v<=hi&&Math.abs((v-lo)/step-Math.round((v-lo)/step))<1e-7}},get validationMessage(){return this.validity.valid?'':'Enter a valid value.'}};
  nodes[m[1]]=n;
 }
 if(nodes.plan)nodes.plan.value='integrated';
 const context=vm.createContext({document:{getElementById:id=>{assert.ok(nodes[id],id);return nodes[id]}},Intl,console});
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
 return {nodes,context,html};
}
for(const c of cases)test(c.file+' invalid inputs suspend output and recovery restores exact baseline',()=>{
 const fixed=load(new URL(c.file,import.meta.url));
 const snap=n=>c.outputs.map(id=>n[id].innerHTML);
 const base=snap(fixed.nodes);
 assert.equal(createHash('sha256').update(JSON.stringify(base)).digest('hex'),c.baseline,'valid defaults must match original captured calculation output');assert.ok(base.every(v=>v.length));
 for(const id of c.ids){
  const n=fixed.nodes[id], prev=n.value, min=Number(n.attrs.min),max=Number(n.attrs.max),step=Number(n.attrs.step);
  assert.match(n.attrs['aria-describedby'],/scenario-validation/);
  for(const bad of ['',String(min-step),String(max+step),String(min+step/2),'NaN']){
   n.value=bad; n.events.input();
   assert.equal(n.attrs['aria-invalid'],'true');assert.match(fixed.nodes['scenario-validation'].textContent,/Scenario paused/);
   assert.deepEqual(snap(fixed.nodes),c.outputs.map(()=>''),'no stale outputs on invalid state');
   n.value=prev; n.events.input(); assert.equal(n.attrs['aria-invalid'],undefined);
   assert.equal(fixed.nodes['scenario-validation'].textContent,'');assert.deepEqual(snap(fixed.nodes),base);
  }
  for(const good of [String(min),String(max)]){n.value=good;n.events.input();assert.equal(n.attrs['aria-invalid'],undefined);assert.ok(snap(fixed.nodes).every(v=>v.length));}
  n.value=prev;n.events.input();
 }
 fixed.nodes[c.ids[0]].value='';fixed.nodes[c.ids[0]].events.input();
 fixed.nodes.reset.events.click();assert.deepEqual(snap(fixed.nodes),base);assert.equal(fixed.nodes['scenario-validation'].textContent,'');
});
