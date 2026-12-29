export default function Testimonials(){
 return <section id="testimonials"><div className="wrap"><h2>Customer testimonials</h2><div className="grid">
  {[1,2,3].map(n=><blockquote key={n}><p>[Placeholder: genuine customer testimonial {n}]</p><footer>[Customer name, company]</footer></blockquote>)}
 </div></div></section>
}
