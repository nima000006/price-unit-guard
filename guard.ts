const factors = { rial:1n, toman:10n } as const;
function factor(unit:string) {
  return unit==='rial'||unit==='toman' ? factors[unit] : null;
}
export function parse(input:string) {
  const s=input.trim().replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632));
  if(!/^(?:[0-9]{1,60}|[0-9]{1,3}(?:,[0-9]{3})+|[0-9]{1,3}(?:٬[0-9]{3})+)$/.test(s)||s.length>80)return null;
  const n=s.replace(/[,٬]/g,'');
  return n.length<=60?BigInt(n):null;
}
export function audit(amount:string,from:string,to:string,payload:string) {
  const f=factor(from),t=factor(to);
  if(!f||!t)return {kind:'unit'} as const;
  const a=parse(amount),actual=parse(payload);
  if(a===null||actual===null)return {kind:'number'} as const;
  const base=a*f;
  if(base%t!==0n)return {kind:'fraction'} as const;
  const expected=base/t;
  const kind=actual===expected?'match':expected>0n&&actual===expected*10n?'high':actual>0n&&expected===actual*10n?'low':'other';
  return {kind,expected,actual,delta:actual-expected} as const;
}
