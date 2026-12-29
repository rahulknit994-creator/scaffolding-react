import {asset} from '../data/products';
export default function About(){
 const img=asset('about');
 return <section id="about" className="alt"><div className="wrap two">
  <div><h2>About us</h2><p>[Company introduction]</p>
  <dl><dt>Manufacturing capabilities</dt><dd>[Plant, capacity and processes]</dd>
  <dt>Industry experience</dt><dd>[Year established and sectors served]</dd>
  <dt>Highlights</dt><dd>[Verified certifications or milestones]</dd></dl></div>
  {img?<img src={img} alt="Manufacturing facility"/>:<div className="ph tall">Photo: about</div>}
 </div></section>
}
