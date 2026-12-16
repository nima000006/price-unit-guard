import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
const p=await b.newPage({viewport:{width:320,height:680},offline:true});
const network=[],errors=[];p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});p.on('pageerror',e=>errors.push(String(e)));
try{
await p.goto(pathToFileURL(process.cwd()+'/Price-Unit-Guard.html').href);
assert.equal(await p.locator('html').getAttribute('dir'),'rtl');
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320);
await p.keyboard.press('Tab'); assert.equal(await p.getByLabel('مبلغ نمایش‌داده‌شده').evaluate(e=>e===document.activeElement),true);
await p.getByRole('button',{name:'بررسی مبلغ'}).click();await p.getByRole('heading',{name:'هر دو واحد را مشخص کنید'}).waitFor();
await p.getByLabel('مبلغ نمایش‌داده‌شده').fill('۱۲۵٬۰۰۰');
await p.getByLabel('واحد نمایش').selectOption('toman');
await p.getByLabel('واحد مورد انتظار API').selectOption('rial');
await p.getByLabel('عدد ارسالی به API').fill('١٢٥٠٠٠٠');
await p.getByRole('button',{name:'بررسی مبلغ'}).click();await p.getByRole('heading',{name:'مبلغ درست است'}).waitFor();
await p.getByRole('button',{name:'ده برابر',exact:true}).click();await p.getByRole('heading',{name:'خروجی ۱۰ برابر بیشتر است'}).waitFor();
await p.getByRole('button',{name:'یک‌دهم',exact:true}).click();await p.getByRole('heading',{name:'خروجی یک‌دهم مبلغ درست است'}).waitFor();
await p.getByLabel('مبلغ نمایش‌داده‌شده').fill('۹۰۰۷۱۹۹۲۵۴۷۴۰۹۹۳');await p.getByLabel('عدد ارسالی به API').fill('90071992547409931');
await p.getByRole('button',{name:'بررسی مبلغ'}).click();await p.getByRole('heading',{name:'مبلغ‌ها هم‌خوان نیستند'}).waitFor();
assert.deepEqual(errors,[]); assert.deepEqual(network,[]);
console.log('PASS',b.version(),'file:// offline; RTL 320px; keyboard focus + labels; missing unit; Persian and Arabic-Indic digits; 10×/0.1×; large exact integer; zero HTTP(S) requests; no page errors');
}finally{await b.close()}
