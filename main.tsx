import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {audit} from './guard';

const format = new Intl.NumberFormat('fa-IR');
const statuses = {
 match:'مبلغ درست است', high:'خروجی ۱۰ برابر بیشتر است',low:'خروجی یک‌دهم مبلغ درست است',other:'مبلغ‌ها هم‌خوان نیستند',
 unit:'هر دو واحد را مشخص کنید',number:'مبلغ‌ها باید عدد صحیح نامنفی باشند',fraction:'تبدیل دقیق به عدد صحیح ممکن نیست'
} as const;
const samples = {match:['125000','toman','rial','1250000'],high:['125000','toman','rial','12500000'],low:['125000','toman','rial','125000']};
function App(){
 const [fields,setFields]=useState(['','','','']);
 const [result,setResult]=useState<ReturnType<typeof audit>|null>(null);
 function set(i:number,v:string){setFields(prev=>prev.map((p,j)=>j===i?v:p));setResult(null)}
 function unit(i:number,label:string){return <label>{label}<select value={fields[i]} onChange={e=>set(i,e.target.value)}><option value="">انتخاب واحد</option><option value="toman">تومان</option><option value="rial">ریال</option></select></label>}
 return <main>
  <header><span className="badge"><span className="dot"/> ابزار آفلاین</span><p className="brand" lang="en" dir="ltr">PRICE UNIT GUARD</p></header>
  <section className="intro"><p className="kicker">کنترل مبلغ پیش از ارسال</p><h1>یک صفر، ده برابر.</h1><p>مبلغی که کاربر می‌بیند با عددی که به API می‌دهید مقایسه کنید. فرض این نسخه: هر تومان برابر ۱۰ ریال است.</p></section>
  <div className="layout"><form onSubmit={e=>{e.preventDefault();setResult(audit(fields[0],fields[1],fields[2],fields[3]))}}>
   <h2>ورودی بررسی</h2>
   <div className="pair"><label>مبلغ نمایش‌داده‌شده<input dir="ltr" inputMode="numeric" placeholder="۱۲۵٬۰۰۰" value={fields[0]} onChange={e=>set(0,e.target.value)}/></label>{unit(1,'واحد نمایش')}</div>
   <div className="pair"><label>عدد ارسالی به API<input dir="ltr" inputMode="numeric" placeholder="۱٬۲۵۰٬۰۰۰" value={fields[3]} onChange={e=>set(3,e.target.value)}/></label>{unit(2,'واحد مورد انتظار API')}</div>
   <button className="primary" type="submit">بررسی مبلغ</button>
   <p className="small">نمونه‌های آزمایشی:</p>
   <div className="samples">{([['match','مبلغ درست'],['high','ده برابر'],['low','یک‌دهم']] as const).map(([k,label])=><button type="button" key={k} onClick={()=>{const s=samples[k] as [string,string,string,string];setFields(s);setResult(audit(...s))}}>{label}</button>)}</div>
  </form>
  <section className="result" aria-live="polite" aria-atomic="true"><p className="kicker">نتیجهٔ بررسی</p>
   <h2 className={result?.kind==='match'?'good':result?'warn':''}>{result?statuses[result.kind]:'هنوز بررسی نشده'}</h2>
   {result&&'expected' in result?<dl>{[['مبلغ مورد انتظار',result.expected],['مبلغ ارسالی',result.actual],['اختلاف',result.delta]].map(([label,value])=><div key={String(label)}><dt>{label}</dt><dd dir="ltr">{format.format(value as bigint)}</dd></div>)}</dl>:<p>{result?.kind==='number'?'رقم فارسی، عربی و لاتین با جداکنندهٔ سه‌رقمی مجاز است. نقطه، علامت، اعشار و بیش از ۶۰ رقم پشتیبانی نمی‌شود.':result?.kind==='fraction'?'ابزار مبلغ را گرد نمی‌کند؛ واحد یا مقدار را از مستندات API بررسی کنید.':'واحدها را طبق قرارداد API یا درگاه خودتان انتخاب کنید؛ این ابزار واحد را حدس نمی‌زند.'}</p>}
  </section></div>
  <footer>بدون اتصال به درگاه • بدون ذخیره یا ارسال داده • مبالغ نمونه ساختگی‌اند</footer>
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>);
