import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function Shop(){
  const {type}=useParams()
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState(type==='cards'?'Metal Cards':type==='riding'?'Riding Apparel':'All')
  const visible=products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()))
  return <div className="page"><div className="page-heading"><p className="eyebrow dark">{category==='All'?'The complete collection':category}</p><h1>Shop INKVISTAR</h1></div>
    <div className="shop-toolbar"><div className="search-box"><Search/><input id="product-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products"/></div><button className="filter-btn"><SlidersHorizontal/> Filters</button></div>
    <div className="shop-layout"><aside className="filters"><h3>Category</h3>{['All','Riding Apparel','Team Apparel','Metal Cards'].map(c=><label key={c}><input type="radio" checked={category===c} onChange={()=>setCategory(c)}/>{c}</label>)}</aside><div><p className="result-count">{visible.length} products</p><div className="product-grid shop-grid">{visible.map(p=><ProductCard key={p.id} product={p}/>)}</div></div></div>
  </div>
}
