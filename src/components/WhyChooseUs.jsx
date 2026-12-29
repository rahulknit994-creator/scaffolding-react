import {ShieldCheck,Factory,Smile,Truck} from 'lucide-react';
const items=[[ShieldCheck,'Product quality'],[Factory,'Manufacturing expertise'],[Smile,'Customer satisfaction'],[Truck,'Timely delivery']];
export default function WhyChooseUs(){
 return <section className="dark"><div className="wrap"><h2>Why choose us</h2><div className="grid">
  {items.map(([Icon,t])=><div key={t}><Icon size={34}/><h3>{t}</h3><p>[Verified supporting detail]</p></div>)}
 </div></div></section>
}
