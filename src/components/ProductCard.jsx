import {asset} from '../data/products';
export default function ProductCard({id,name,text,onEnquire}){
 const img=asset(id);
 return <article id={id} className="card">
  {img?<img src={img} alt={name} loading="lazy"/>:<div className="ph">Photo: {id}</div>}
  <h3>{name}</h3><p>{text}</p>
  <button className="btn" onClick={()=>onEnquire(name)}>Enquire now</button>
 </article>
}
