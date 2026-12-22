import { Link, NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, Search, User, ShoppingBag, MessageCircle, Globe } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Layout(){
  const [open,setOpen]=useState(false)
  const {count}=useCart()
  const nav=[['Shop','/shop'],['Horse Riding','/shop/riding'],['Custom T-Shirts','/customise'],['Metal Cards','/metal-cards'],['Bulk Orders','/bulk'],['About','/about'],['Contact','/contact']]
  return <>
    <div className="announcement">Premium Custom Equestrian Apparel | Delivery Within 10–15 Days</div>
    <header className="header">
      <button className="icon-btn mobile-only" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      <Link className="brand" to="/" aria-label="INKVISTAR home"><img src="/images/inkvistar-branding-mockup.png" alt="INKVISTAR navy and orange full brand mockup"/></Link>
      <nav className={open?'nav open':'nav'}>{nav.map(([n,p])=><NavLink key={p} to={p} onClick={()=>setOpen(false)}>{n}</NavLink>)}</nav>
      <div className="header-actions">
        <button className="icon-btn" aria-label="Search" onClick={()=>document.querySelector<HTMLInputElement>('#product-search')?.focus()}><Search/></button>
        <Link className="icon-btn" to="/account" aria-label="Account"><User/></Link>
        <Link className="icon-btn bag" to="/cart" aria-label="Shopping cart"><ShoppingBag/><em>{count}</em></Link>
      </div>
    </header>
    <main><Outlet/></main>
    <footer className="footer">
      <div className="footer-grid">
        <div><div className="brand footer-brand"><img src="/images/inkvistar-branding-mockup.png" alt="INKVISTAR navy and orange full brand mockup"/></div><div className="social"><Globe/><Globe/></div></div>
        <div><h3>Shop</h3><Link to="/shop/riding">Riding Apparel</Link><Link to="/customise">Custom T-Shirts</Link><Link to="/metal-cards">Metal Cards</Link><Link to="/bulk">Bulk Orders</Link></div>
        <div><h3>Customer Care</h3><Link to="/delivery">Shipping &amp; Delivery</Link><Link to="/returns">Returns &amp; Refunds</Link><Link to="/faq">FAQ</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Stay Connected</h3><p>New collections, team stories and bespoke offers.</p><form className="newsletter" onSubmit={e=>e.preventDefault()}><input type="email" required placeholder="Email address" aria-label="Email address"/><button>Join</button></form></div>
      </div>
      <div className="footer-bottom"><span>© 2026 INKVISTAR. All rights reserved.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div></div>
    </footer>
    <a className="whatsapp" href="https://wa.me/447700900000?text=Hello%20INKVISTAR%2C%20I%20would%20like%20to%20make%20an%20enquiry" target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"><MessageCircle/></a>
  </>
}
