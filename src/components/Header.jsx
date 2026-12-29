import {useState} from 'react';
import {Menu,X,Phone} from 'lucide-react';
import {company,asset} from '../data/products';
const links=[['home','Home'],['about','About Us'],['products','Products'],['testimonials','Testimonials'],['contact','Contact Us']];
export default function Header(){
 const [open,setOpen]=useState(false);
 const logo=asset('logo');
 return <header><div className="wrap bar">
  <a href="#home" className="logo">{logo?<img src={logo} alt={company.name}/>:company.name}</a>
  <nav id="menu" className={open?'open':''}>{links.map(([id,t])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{t}</a>)}</nav>
  {company.phone?<a className="phone" href={'tel:'+company.phone}><Phone size={16}/>{company.phone}</a>:<span className="phone">[Phone]</span>}
  <a className="btn cta" href="#contact">Enquire now</a>
  <button className="burger" aria-label="Toggle menu" aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>
}
