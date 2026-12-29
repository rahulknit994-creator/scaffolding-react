import {useState} from 'react';
import {products,company} from '../data/products';
const empty={name:'',email:'',mobile:'',message:''};
const rules={name:v=>v.trim().length>1||'Enter your name',email:v=>/^\S+@\S+\.\S+$/.test(v)||'Enter a valid email',
 mobile:v=>/^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.trim())||'Enter a 10-digit mobile number',product:v=>!!v||'Select a product',message:v=>v.trim().length>9||'Describe your requirement (10+ characters)'};
export default function EnquiryForm({product,setProduct}){
 const [data,setData]=useState(empty),[errors,setErrors]=useState({}),[status,setStatus]=useState('');
 const all={...data,product};
 const submit=e=>{e.preventDefault();
  const found={};for(const k in rules){const r=rules[k](all[k]);if(r!==true)found[k]=r}
  setErrors(found);setStatus('');
  if(Object.keys(found).length)return;
  if(!company.email)return setStatus('Not sent: add a company email in src/data/products.js.');
  location.href=`mailto:${company.email}?subject=${encodeURIComponent('Enquiry: '+product)}&body=${encodeURIComponent(Object.entries(all).map(([k,v])=>k+': '+v).join('\n'))}`;
  setStatus('Your email app should open. Press send there to complete the enquiry.')};
 const field=(k,label,el)=><label>{label}{el({value:all[k],'aria-invalid':!!errors[k],onChange:e=>k==='product'?setProduct(e.target.value):setData({...data,[k]:e.target.value})})}<small role="alert">{errors[k]}</small></label>;
 return <section id="contact" className="alt"><div className="wrap narrow"><h2>Send an enquiry</h2>
  <form onSubmit={submit} noValidate>
   {field('name','Name',p=><input {...p}/>)}{field('email','Email',p=><input type="email" {...p}/>)}
   {field('mobile','Mobile number',p=><input type="tel" {...p}/>)}
   {field('product','Product',p=><select {...p}><option value="">Choose a product</option>{products.map(x=><option key={x.id}>{x.name}</option>)}</select>)}
   {field('message','Requirement',p=><textarea rows="4" {...p}/>)}
   <button className="btn">Send enquiry</button><p role="status">{status}</p>
  </form></div></section>
}
