import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {company} from './data/products';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCategories from './components/ProductCategories';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import EnquiryForm from './components/EnquiryForm';
import Footer from './components/Footer';
export default function App(){
 const [product,setProduct]=useState('');
 const enquire=n=>{setProduct(n);document.getElementById('contact').scrollIntoView()};
 return <><Header/><main><Hero/><ProductCategories onEnquire={enquire}/><About/><WhyChooseUs/><Testimonials/><EnquiryForm product={product} setProduct={setProduct}/></main><Footer/>
 {company.whatsapp&&<a className="wa" href={'https://wa.me/'+company.whatsapp} aria-label="Chat on WhatsApp"><MessageCircle/></a>}</>
}
