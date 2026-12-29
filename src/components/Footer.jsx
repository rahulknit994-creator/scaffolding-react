import {company,products} from '../data/products';
export default function Footer(){
 return <footer className="site"><div className="wrap grid">
  <div><h3>{company.name}</h3><p>Scaffolding and shuttering products.</p></div>
  <div><h3>Quick links</h3>{['home','about','products','testimonials','contact'].map(x=><a key={x} href={'#'+x}>{x[0].toUpperCase()+x.slice(1)}</a>)}</div>
  <div><h3>Products</h3>{products.map(p=><a key={p.id} href={'#'+p.id}>{p.name}</a>)}</div>
  <div><h3>Contact</h3><p>{company.address}<br/>{company.phone||'[Phone]'}<br/>{company.email||'[Email]'}</p>
  {company.social.length?company.social.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>):<p>[Social media links]</p>}</div>
 </div></footer>
}
