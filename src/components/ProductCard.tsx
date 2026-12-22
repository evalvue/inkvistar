import { Link } from 'react-router-dom'
import { Eye, ShoppingBag } from 'lucide-react'
import type { Product } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductCard({product}:{product:Product}){
  const {addItem}=useCart()
  return <article className="product-card">
    <div className="product-image"><Link to={`/product/${product.id}`}><img src={product.image} alt={product.name}/></Link>{product.badge&&<span className="badge">{product.badge}</span>}<button className="quick-view" title="Quick view"><Eye/> Quick view</button></div>
    <div className="product-info"><Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link><p className="price">£{product.price}</p><div className="swatches">{product.colours.slice(0,5).map(c=><span key={c} title={c} style={{background:c==='Ivory'?'#eee7d8':c==='Gold'?'#c9a86a':c==='Silver'?'#bbb':c==='Navy'?'#1d2b45':c==='Black'?'#171717':c==='Charcoal'?'#4a4a48':c==='Burgundy'?'#69333a':c==='Sage'?'#9ba08c':c==='Rose Gold'?'#b77b72':c==='Taupe'?'#a69a88':c==='White'?'#fff':'#6a6a68'}}/>)}</div><button className="add-small" onClick={()=>addItem({product,quantity:1,size:product.sizes[0],colour:product.colours[0]})}><ShoppingBag/> Add to bag</button></div>
  </article>
}
