import test from 'node:test';
import assert from 'node:assert/strict';
import { audit } from './guard.ts';
const cases=[
 ['125000','toman','rial','1250000','match'],['۱۲۵٬۰۰۰','toman','rial','١٢٥٠٠٠٠','match'],
 ['125000','toman','rial','12500000','high'],['125000','toman','rial','125000','low'],
 ['5','toman','rial','49','other'],['0','rial','toman','0','match'],['5','rial','toman','0','fraction'],
 ['100','unknown','rial','100','unit'],['100','rial','','100','unit'],['1.5','toman','rial','15','number'],
 ['1,25','toman','rial','1250','number'],['-100','rial','rial','100','number'],
 ['9007199254740993','toman','rial','90071992547409930','match'],
 ['9007199254740993','toman','rial','90071992547409931','other'],['1'.repeat(61),'toman','rial','0','number']
] as const;
for(const [i,[a,f,t,p,k]] of cases.entries())test('case '+i+' '+k,()=>assert.equal(audit(a,f,t,p).kind,k));
