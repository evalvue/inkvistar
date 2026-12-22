import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingBag, Heart, Truck } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductDetail(){
  const {id}=useParams(); const product=products.find(p=>p.id===id)||products[0]
  const [image,setImage]=useState(product.images[0]); const [colour,setColour]=useState(product.colours[0]); const [size,setSize]=useState(product.sizes[0]); const [qty,setQty]=useState(1)
  const {addItem}=useCart()
  return <div className="product-page"><div className="product-gallery"><div className="thumbs">{product.images.map(img=><button key={img} onClick={()=>setImage(img)}><img src={img} alt={`${product.name} view`}/></button>)}</div><div className="main-image"><img src={image} alt={product.name}/></div></div>
    <div className="product-detail"><p className="eyebrow dark">{product.category}</p><h1>{product.name}</h1><p className="price large">£{product.price}</p><p className="description">{product.description}</p>
      <div className="option"><label>Colour: <b>{colour}</b></label><div className="colour-options">{product.colours.map(c=><button key={c} className={colour===c?'selected':''} onClick={()=>setColour(c)}>{c}</button>)}</div></div>
      <div className="option"><label>Size: <b>{size}</b></label><div className="size-options">{product.sizes.map(s=><button key={s} className={size===s?'selected':''} onClick={()=>setSize(s)}>{s}</button>)}</div></div>
      <div className="purchase-row"><div className="quantity"><button onClick={()=>setQty(q=>Math.max(1,q-1))}>−</button><span>{qty}</span><button onClick={()=>setQty(q=>q+1)}>+</button></div><button className="btn dark wide" onClick={()=>addItem({product,quantity:qty,size,colour})}><ShoppingBag/> Add to bag</button><button className="heart" aria-label="Save to wishlist"><Heart/></button></div>
      <div className="detail-actions"><Link className="btn outline wide" to={product.category==='Metal Cards'?`/customise/card/${product.id}`:`/customise/${product.id}`}>Customise this product</Link><Link className="btn gold wide" to="/bulk">Bulk enquiry</Link></div>
      <div className="delivery-note"><Truck/><div><b>Estimated Delivery: 10–15 Days</b><span>Timing begins after final design approval and order confirmation.</span></div></div>
      <details open><summary>Material &amp; specifications</summary><p>{product.material}. XS–XXXL sizing available. Designed for a regular, refined fit.</p></details><details><summary>Delivery &amp; care</summary><p>Allow 10–15 days after approval. Wash cold and inside out; do not bleach.</p></details>
    </div>
  </div>
}
