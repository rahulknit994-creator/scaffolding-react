// Replace bracketed values with verified company details.
export const company={name:'[Company name]',phone:'',email:'',whatsapp:'',address:'[Address]',social:[]};// social: [{label,url}]; whatsapp: digits with country code
const files=import.meta.glob('../assets/*.{jpg,jpeg,png,webp,svg}',{eager:true,import:'default'});
export const asset=n=>Object.entries(files).find(([p])=>p.split('/').pop().split('.')[0]===n)?.[1];
const list=[
['Scaffolding Accessories','Couplers, base plates and fittings for assembling scaffolds.'],
['Cuplock Scaffolding System','Modular verticals and ledgers joined by locking cups.'],
['Shuttering Plates','Reusable formwork panels for concrete casting.'],
['Mild Steel Shuttering Plates','Steel-faced plates for slabs, beams and columns.'],
['Scaffolding Props Jack','Adjustable supports for slabs and beams during curing.'],
['Scaffoldings','Access and support frames for construction work.'],
['Centering Plates','Plates that support slab concrete from below.'],
['Mild Steel Pipes','Pipes for scaffolding and structural support.']];
export const products=list.map(([name,text])=>({name,text,id:name.toLowerCase().replaceAll(' ','-')}));
