import { Link } from 'react-router-dom'
import { ArrowRight, Upload, Palette, Shirt, Check, Package, Award, Users } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const categories=[
  ['Horse Riding T-Shirts','/shop/riding','/images/horse-riding.jpg'],
  ['Custom Riding Shirts','/customise','/images/black-tee.jpg'],
  ['Team & Club Apparel','/bulk','/images/team-riders.jpg'],
  ['Custom Metal Cards','/metal-cards','/images/metal.jpg'],
  ['Luxury Business Cards','/customise/card','/images/gold.jpg'],
  ['Bulk Orders','/bulk','/images/clothing.jpg'],
]
export default function Home(){
  return <>
    <section className="hero">
      <img src="/images/hero.jpg" alt="Premium horse and rider in a countryside setting"/>
      <div className="hero-overlay"/>
      <div className="hero-content"><p className="eyebrow">Bespoke equestrian goods</p><h1>Designed for Riders.<br/><i>Crafted for Excellence.</i></h1><p>Premium horse riding apparel and personalised metal cards designed around your identity.</p><div className="hero-buttons"><Link className="btn light" to="/shop">Explore Collection</Link><Link className="btn outline-light" to="/customise">Customise Your Product</Link><Link className="text-link" to="/bulk">Request Bulk Quote <ArrowRight/></Link></div></div>
    </section>
    <section className="brand-showcase" aria-label="INKVISTAR full brand identity">
      <img src="/images/inkvistar-branding-mockup.png" alt="Complete INKVISTAR navy and orange logo, business card and apparel branding"/>
    </section>
    <section className="section"><div className="section-head"><div><p className="eyebrow dark">Curated collections</p><h2>Shop by category</h2></div><Link className="text-link dark" to="/shop">View all <ArrowRight/></Link></div><div className="category-grid">{categories.map(([name,path,image])=><Link className="category-card" key={name} to={path}><img src={image} alt={name}/><div><h3>{name}</h3><span>Discover <ArrowRight/></span></div></Link>)}</div></section>
    <section className="section warm"><div className="section-head"><div><p className="eyebrow dark">Most loved</p><h2>Best sellers</h2></div><Link className="text-link dark" to="/shop">Shop all <ArrowRight/></Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
    <section className="custom-banner"><div><p className="eyebrow">Make it unmistakably yours</p><h2>Your Design. Your Identity.<br/><i>Your Product.</i></h2><p>Upload your own logo, artwork or image and personalise every detail with our online design studio.</p><Link className="btn light" to="/customise">Start Customising</Link></div><img src="/images/black-tee.jpg" alt="Premium personalised apparel"/></section>
    <section className="section"><div className="center-head"><p className="eyebrow dark">Simple &amp; considered</p><h2>How it works</h2></div><div className="steps">{[
      [Shirt,'Choose your product','Select apparel or a metal card.'],[Upload,'Upload your design','Add a logo, image or artwork.'],[Palette,'Make it personal','Choose colours, size and quantity.'],[Check,'Submit for approval','Review and send your order or enquiry.'],[Package,'Receive your piece','Delivery begins after final approval.']
    ].map(([Icon,title,text],i)=>{const I=Icon as typeof Shirt;return <div className="step" key={String(title)}><span>{i+1}</span><I/><h3>{String(title)}</h3><p>{String(text)}</p></div>})}</div></section>
    <section className="bulk-banner"><img src="/images/team-riders.jpg" alt="Equestrian team riders"/><div><p className="eyebrow">Teams, clubs &amp; organisations</p><h2>Outfit Your Entire<br/><i>Riding Team.</i></h2><p>Tailored quantities and cohesive branding for riding clubs, schools, teams, competitions and corporate merchandise.</p><Link className="btn dark" to="/bulk">Get Bulk Pricing</Link></div></section>
    <section className="section"><div className="center-head"><p className="eyebrow dark">The INKVISTAR standard</p><h2>Why choose us</h2></div><div className="features">{[[Award,'Premium Quality','Purpose-selected materials and precise finishing.'],[Palette,'Custom Designs','Every detail shaped around your identity.'],[Users,'Individual &amp; Bulk','Personal pieces or complete team collections.'],[Check,'Personalised Service','Professional artwork review before production.'],[Package,'10–15 Days','Delivery after design approval and confirmation.']].map(([Icon,title,text])=>{const I=Icon as typeof Award;return <div className="feature" key={String(title)}><I/><h3>{String(title)}</h3><p>{String(text)}</p></div>})}</div></section>
    <section className="section warm"><div className="center-head"><p className="eyebrow dark">Client impressions</p><h2>Made to be remembered</h2></div><div className="reviews">{[
      ['“The finish and presentation were exceptional. Our club shirts feel every bit as premium as they look.”','Sophie M.','Riding Club'],
      ['“A beautifully simple customisation process and excellent attention to detail.”','Daniel R.','Business Customer'],
      ['“Sample review until verified customer stories are available. Demo testimonial.”','INKVISTAR Demo','Sample Review']
    ].map(([quote,name,role])=><blockquote key={name}><div>★★★★★</div><p>{quote}</p><footer><b>{name}</b><span>{role}</span></footer></blockquote>)}</div></section>
  </>
}
