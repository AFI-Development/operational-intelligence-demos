import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const entries = {
 '/portfolio/monthly-management-review/': 'Monthly_Management_Review_Client_Report.html',
 '/portfolio/onboarding-controls-readiness-diagnostic/': 'Onboarding_Controls_Readiness_Diagnostic.html',
 '/portfolio/outsourced-accounting-department-operations/': 'Outsourced_Accounting_Department_Operations.html',
 '/portfolio/managed-business-services-client-workspace/': 'Managed_Business_Services_Client_Workspace.html',
};
const hash=(html,tag)=>{const match=html.match(new RegExp('<'+tag+'>([\\s\\S]*?)</'+tag+'>'));if(!match)throw new Error('Missing '+tag);return "'sha256-"+createHash('sha256').update(match[1]).digest('base64')+"'";};
const pages=Object.fromEntries(Object.entries(entries).map(([p,f])=>{const html=readFileSync(new URL(f,import.meta.url),'utf8');return [p,{html,script:hash(html,'script'),style:hash(html,'style')}]}));
const headers={"X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=()","Strict-Transport-Security":"max-age=31536000","Cross-Origin-Opener-Policy":"same-origin","X-Permitted-Cross-Domain-Policies":"none","Cache-Control":"no-cache","Content-Type":"text/html; charset=utf-8"};
const script='const pages='+JSON.stringify(pages)+';const headers='+JSON.stringify(headers)+';'+
`export default {async fetch(r){const u=new URL(r.url);if(!["GET","HEAD"].includes(r.method))return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD"}});if(!u.pathname.endsWith("/")&&pages[u.pathname+"/"])return Response.redirect(new URL(u.pathname+"/"+u.search,u.origin),301);const p=pages[u.pathname];if(!p)return new Response("Not found",{status:404});const csp="default-src 'none'; script-src "+p.script+"; style-src "+p.style+"; img-src data:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";return new Response(r.method==="HEAD"?null:p.html,{headers:{...headers,"Content-Security-Policy":csp}})}}`;
writeFileSync(new URL('worker.generated.mjs',import.meta.url),script);
console.log('Built dedicated managed-services portfolio worker');
