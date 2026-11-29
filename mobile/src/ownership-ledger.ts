import {validDate} from './domain.ts';
import type {AppData} from './domain.ts';
import {expenseCategoryLabels} from './expenses.ts';
import {expenseCategories} from './records.ts';
import type {ExpenseCategory} from './records.ts';

export type CostCategory='fuel'|'service'|ExpenseCategory;
export type CostFilter='all'|CostCategory;
export const costCategoryLabels:Record<CostCategory,string>={fuel:'Paliwo',service:'Serwis',...expenseCategoryLabels};
export const costCategories:CostCategory[]=['fuel','service',...expenseCategories];
export type OwnershipLedgerRow={id:string;date:string;kind:'fuel'|'service'|'expense';category:CostCategory;title:string;costCents:number;mileage:number|null;futureDated:boolean;fuel:{volumeMl:number;priceCents:number;full:boolean}|null};
export type OwnershipLedger={vehicleName:string;month:string;checkedOn:string;category:CostFilter;rows:OwnershipLedgerRow[];totalCents:number;entriesInMonth:number;futureDatedCount:number;categories:{category:CostCategory;count:number;totalCents:number}[]};
const nonnegativeInteger=(n:unknown):n is number=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0;
export function buildOwnershipLedger(state:AppData,vehicleId:string,month:string,category:CostFilter,today:string):OwnershipLedger{
 const vehicle=state.vehicles.find(v=>v.id===vehicleId);
 if(!vehicle||!/^(?!0000)\d{4}-(0[1-9]|1[0-2])$/.test(month)||!validDate(today)||(category!=='all'&&!costCategories.includes(category)))throw new Error('Wybierz samochód, poprawny miesiąc RRRR-MM i kategorię kosztów.');
 const all:OwnershipLedgerRow[]=[],ids=new Set<string>();
 for(const [kind,entries] of [['fuel',state.fuel],['service',state.service],['expense',state.expenses]] as const){
  for(const entry of entries){
   if(entry.vehicleId!==vehicleId)continue;
   if(!validDate(entry.date))throw new Error('Historia kosztów zawiera nieprawidłową datę.');
   if(entry.date.slice(0,7)!==month)continue;
   if(typeof entry.id!=='string'||!entry.id.trim()||ids.has(entry.id)||!nonnegativeInteger(entry.costCents))throw new Error('Historia kosztów zawiera nieprawidłową kwotę lub powtórzony wpis.');
   ids.add(entry.id);
   let rowCategory:CostCategory,title:string,mileage:number|null=null,fuel:OwnershipLedgerRow['fuel']=null;
   if(kind==='fuel'&&'volumeMl' in entry){
    if(!nonnegativeInteger(entry.volumeMl)||entry.volumeMl===0||!nonnegativeInteger(entry.priceCents)||entry.priceCents===0||typeof entry.full!=='boolean')throw new Error('Tankowanie ma nieprawidłowe jednostki.');
    rowCategory='fuel';title='Tankowanie';mileage=entry.mileage;fuel={volumeMl:entry.volumeMl,priceCents:entry.priceCents,full:entry.full};
   }else if(kind==='service'&&'mileage' in entry&&'title' in entry){rowCategory='service';title=entry.title;mileage=entry.mileage;}
   else if(kind==='expense'&&'category' in entry&&expenseCategories.includes(entry.category)){rowCategory=entry.category;title=entry.title;}
   else throw new Error('Nieznany rodzaj kosztu.');
   if(typeof title!=='string'||!title.trim()||title.length>200||(mileage!==null&&!nonnegativeInteger(mileage)))throw new Error('Sprawdź nazwę i przebieg wpisu kosztów.');
   all.push({id:entry.id,date:entry.date,kind,category:rowCategory,title,costCents:entry.costCents,mileage,fuel,futureDated:entry.date>today});
  }
 }
 all.sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
 const categories=costCategories.map(c=>({category:c,count:0,totalCents:0}));
 for(const row of all){const c=categories.find(c=>c.category===row.category)!;c.count++;c.totalCents+=row.costCents;if(!Number.isSafeInteger(c.totalCents))throw new Error('Suma kosztów przekracza bezpieczny zakres.');}
 const rows=all.filter(row=>category==='all'||row.category===category),totalCents=rows.reduce((sum,r)=>sum+r.costCents,0);
 if(!Number.isSafeInteger(totalCents))throw new Error('Suma kosztów przekracza bezpieczny zakres.');
 return {vehicleName:`${vehicle.make} ${vehicle.model} (${vehicle.year})`,month,checkedOn:today,category,rows,totalCents,entriesInMonth:all.length,futureDatedCount:rows.filter(r=>r.futureDated).length,categories};
}
