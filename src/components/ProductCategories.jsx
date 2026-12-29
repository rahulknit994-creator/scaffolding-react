import {products} from '../data/products';
import ProductCard from './ProductCard';
export default function ProductCategories({onEnquire}){
 return <>
 <section className="alt"><div className="wrap"><h2>Product categories</h2>
  <ul className="cats">{products.map(p=><li key={p.id}><a href={'#'+p.id}>{p.name}</a></li>)}</ul></div></section>
 <section id="products"><div className="wrap"><h2>Our products</h2>
  <div className="grid">{products.map(p=><ProductCard key={p.id} {...p} onEnquire={onEnquire}/>)}</div></div></section>
 </>
}
