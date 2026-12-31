import {batch,grid,load,read,train} from './jalan.mjs'
const lapak=(free,plus=5,days=7,hargaL=3,unitL=8,loss=.5,mat=1)=>({free,plus,days,hargaL,unitL,loss,mat})
const kit=(form,amount=2,hargaK=3,unitK=14,expWin=10)=>({form,amount,hargaK,unitK,expWin})
const wide=lapak(5)
export const groups={
  batas:Object.fromEntries([2,3,5,8,12].flatMap(f=>[['C'+f,{free:f}],['L'+f,lapak(f)]])),
  manfaat:{E:kit('exp'),I:kit('input'),O:kit('own'),E2:kit('exp',2,2),I2:kit('input',1,2),O2:kit('own',1,2)}
}
const one=kit('input',1,2), two=kit('input')
groups.gabungan={...Object.fromEntries([3,5,8].flatMap(f=>[['I'+f,{...lapak(f),...two}],['J'+f,{...lapak(f),...one}]])),
 E5:{...wide,...kit('exp')},O5:{...wide,...kit('own')}}
groups.tingkat={T:{l1:true},TL:{l1:true,...wide},TK:{l1:true,...two},TI:{l1:true,...groups.gabungan.I5},
 TJ:{l1:true,...groups.gabungan.J5},T8:{l1:true,...groups.gabungan.I8}}
groups.cepat=Object.fromEntries([2,3,4,5,6].flatMap(f=>[['S'+f,{...lapak(f,2,3,2,12,.85),fast:true,...two}],
 ['D'+f,{...lapak(f,7,14,4,7,.75,2),fast:true,...two}]]))
const cheap=kit('input',2,2,12)
groups.hemat=Object.fromEntries([.55,.75,1].flatMap((useRate,i)=>[['H'+i,{...cheap,useRate}],['G'+i,{...cheap,useRate,...wide}],['V'+i,{...cheap,useRate,...lapak(8,4,10,2,12,.3)}]]))
const safe={...cheap,useRate:.75}
groups.bengkel=Object.fromEntries([12,14,16].flatMap(interval=>[2,3].map(hargaB=>['B'+interval+hargaB,
  {...groups.hemat.V1,interval,hargaB,unitB:hargaB===2?15:12}])))
groups.ukuran=Object.fromEntries([5,8,12].flatMap(f=>[['F'+f,{...safe,free:f}],
 ['P'+f,{...safe,...lapak(f,4,10,2,12,.3)}],['Q'+f,{...safe,...lapak(f,2,7,4,4,.7)}]]))
const name=process.argv[2]
if(process.argv[1]===import.meta.filename && groups[name]) await batch(name,grid(groups[name]))

