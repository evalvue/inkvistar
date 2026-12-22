import { Link } from 'react-router-dom'
import { ArrowRight, CreditCard, Nfc, Palette, QrCode, Ruler, ShieldCheck } from 'lucide-react'

type MetalCard = {
  name: string
  price: string
  type: string
  finish: string
  description: string
  accent: string
  pattern: 'none' | 'lines' | 'gold' | 'matrix' | 'spades'
  image: string
  badge?: string
}

const bankCards: MetalCard[] = [
  {name:'Custom Studio Card',price:'£89.99',type:'Metal bank card',finish:'Choice of steel or brass',description:'Create a fully personalised metal card with your own artwork, text and premium finish.',accent:'#1c1c1c',pattern:'none',image:'/images/card-black.jpg',badge:'Custom'},
  {name:'Midnight Gold',price:'£89.99',type:'Metal bank card',finish:'Matte black / gold',description:'An understated black finish with a precise gold contrast and premium engraved detailing.',accent:'#171717',pattern:'gold',image:'/images/card-gold.jpg',badge:'Popular'},
  {name:'Neon Ace',price:'£89.99',type:'Metal bank card',finish:'Black / white',description:'A striking playing-card inspired layout with crisp, high-contrast artwork.',accent:'#111111',pattern:'spades',image:'/images/card-premium.jpg',badge:'Limited'},
  {name:'Chrome Matrix',price:'£89.99',type:'Metal bank card',finish:'Brushed steel',description:'Digital-inspired details over a dark brushed-metal finish.',accent:'#252525',pattern:'matrix',image:'/images/card-metal.jpg'},
  {name:'Golden Sovereign',price:'£89.99',type:'Metal bank card',finish:'Gold plated',description:'A confident gold design with an engraved crest-inspired focal point.',accent:'#a78137',pattern:'lines',image:'/images/card-gold.jpg'},
  {name:'Abstract Mono',price:'£89.99',type:'Metal bank card',finish:'Anodised colour',description:'Modern geometric artwork on a durable custom-colour metal surface.',accent:'#4d4f52',pattern:'lines',image:'/images/card-brushed.jpg'},
]

const businessCards: MetalCard[] = [
  {name:'Matte Black Steel',price:'From £2.50',type:'Classic engraved card',finish:'Matte black',description:'10 cards £12.70 each, 50 £5.05, 100 £4.63, 500+ £2.50.',accent:'#171717',pattern:'none',image:'/images/card-black.jpg',badge:'Most popular'},
  {name:'Matte Black Gold',price:'From £2.50',type:'Classic engraved card',finish:'Black with gold detail',description:'10 cards £12.70 each, 50 £5.05, 100 £4.63, 500+ £2.50.',accent:'#171717',pattern:'gold',image:'/images/card-gold.jpg'},
  {name:'Brushed Silver',price:'From £2.75',type:'Classic engraved card',finish:'Brushed stainless steel',description:'10 cards £13.97 each, 50 £5.56, 100 £5.09, 500+ £2.75.',accent:'#9e9e9a',pattern:'lines',image:'/images/card-brushed.jpg'},
  {name:'Brushed Gold',price:'From £2.75',type:'Classic engraved card',finish:'Gold plated brass',description:'10 cards £13.97 each, 50 £5.56, 100 £5.09, 500+ £2.75.',accent:'#b08a45',pattern:'lines',image:'/images/card-gold.jpg'},
  {name:'Custom Colour',price:'From £3.00',type:'Full-colour card',finish:'CMYK print',description:'10 cards £14.22 each, 50 £5.81, 100 £5.34, 500+ £3.00.',accent:'#35556e',pattern:'lines',image:'/images/card-premium.jpg'},
]

function CardPreview({card}:{card:MetalCard}) {
  return <div className="metal-card-preview" style={{background:card.accent}}>
    <img className="card-product-image" src={card.image} alt={`${card.name} metal card`}/>
    {card.pattern==='lines'&&<><i className="card-line one"/><i className="card-line two"/></>}
    {card.pattern==='gold'&&<><i className="gold-orbit"/><i className="gold-dot"/></>}
    {card.pattern==='matrix'&&<span className="matrix-mark">01<br/>10<br/>AV</span>}
    {card.pattern==='spades'&&<span className="spade-mark">♠</span>}
    <span className="card-chip"/>
    <div><small>INKVISTAR</small><b>•••• 2049</b></div>
  </div>
}

export default function MetalCards(){
  return <div className="metal-catalogue">
    <section className="metal-hero">
      <img src="/images/metal.jpg" alt="Premium metal card"/>
      <div className="metal-hero-overlay"/>
      <div><p className="eyebrow">Precision made in metal</p><h1>Cards designed to<br/><i>leave an impression.</i></h1><p>Custom metal bank cards, engraved business cards and NFC cards for individuals and teams.</p><div className="hero-buttons"><a className="btn light" href="#bank-cards">Explore cards</a><Link className="btn outline-light" to="/bulk">Get bulk pricing</Link></div></div>
    </section>

    <section className="metal-service-bar">
      <span><ShieldCheck/> Quality guarantee</span><span><Ruler/> 0.5 / 0.8 / 1.0 mm</span><span><Palette/> 25+ finishes</span><span><Nfc/> NFC available</span>
    </section>

    <section className="page" id="bank-cards">
      <div className="page-heading"><p className="eyebrow dark">Metal bank cards</p><h1>Personalised metal bank cards</h1><p>From £89.99 per card · Custom design service · 7–10 day production</p></div>
      <div className="metal-card-grid">{bankCards.map(card=><article className="metal-product" key={card.name}><div className="metal-product-image">{card.badge&&<span className="badge">{card.badge}</span>}<CardPreview card={card}/></div><div className="metal-product-info"><p>{card.type}</p><h2>{card.name}</h2><b className="price">{card.price}</b><span className="finish">{card.finish}</span><p>{card.description}</p><Link className="text-link dark" to="/customise/card">Customise card <ArrowRight/></Link></div></article>)}</div>
    </section>

    <section className="metal-nfc">
      <div><p className="eyebrow">Tap to share</p><h2>NFC metal business cards</h2><p>Share contact details, a website or digital profile with one tap. Every NFC card can include a free QR code for wider phone compatibility.</p><ul><li><Nfc/> Embedded NFC chip</li><li><QrCode/> QR code included</li><li><ShieldCheck/> Editable digital destination</li></ul><Link className="btn light" to="/bulk">Request an NFC quote</Link></div>
      <CardPreview card={{name:'NFC',price:'',type:'',finish:'',description:'',accent:'#171717',pattern:'gold',image:'/images/card-premium.jpg'}}/>
    </section>

    <section className="page">
      <div className="page-heading"><p className="eyebrow dark">Engraved business cards</p><h1>Classic metal finishes</h1><p>Starting at £2.50 per card at 500+ quantity · Volume discounts shown below</p></div>
      <div className="finish-grid">{businessCards.map(card=><article className="finish-card" key={card.name}><CardPreview card={card}/><div><p>{card.type}</p><h2>{card.name}</h2><b className="price">{card.price}</b><span className="finish">{card.finish}</span><p>{card.description}</p><Link className="btn outline wide" to="/bulk">Get volume quote</Link></div></article>)}</div>
    </section>

    <section className="metal-specs">
      <div><CreditCard/><h3>Classic metal cards</h3><p>Precision engraving or full-colour print, with 0.5, 0.8 or 1.0 mm thickness options.</p></div>
      <div><Nfc/><h3>NFC cards</h3><p>Embedded tap-to-share technology for profiles, contacts, links and lead capture.</p></div>
      <div><QrCode/><h3>QR code cards</h3><p>Printed QR codes for fast scanning on devices with or without NFC support.</p></div>
    </section>
  </div>
}
