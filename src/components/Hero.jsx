import {asset} from '../data/products';
export default function Hero(){
 const bg=asset('hero');
 return <section id="home" className="hero" style={bg?{backgroundImage:`linear-gradient(90deg,#0f2740ee,#0f274066),url(${bg})`}:undefined}><div className="wrap">
  <h1>Scaffolding and shuttering for construction sites</h1>
  <p>Cuplock systems, shuttering plates, props and steel pipes for contractors and builders.</p>
  <a className="btn" href="#products">View products</a> <a className="btn ghost" href="#contact">Request a quote</a>
 </div></section>
}
