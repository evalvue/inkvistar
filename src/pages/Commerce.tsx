import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag, Truck } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function Cart(){
  const {items,removeItem,total}=useCart()
  return <div className="narrow-page"><div className="page-heading"><p className="eyebrow dark">Your selection</p><h1>Shopping bag</h1></div>{items.length===0?<div className="empty"><ShoppingBag/><h2>Your bag is empty</h2><Link className="btn dark" to="/shop">Explore collection</Link></div>:<div className="cart-layout"><div className="cart-items">{items.map((item,i)=><div className="cart-item" key={i}><img src={item.product.image} alt={item.product.name}/><div><h3>{item.product.name}</h3><p>{item.colour} / {item.size}</p><b>£{item.product.price} × {item.quantity}</b></div><button onClick={()=>removeItem(i)} aria-label="Remove item"><Trash2/></button></div>)}</div><aside className="summary-card"><h3>Order summary</h3><div><span>Subtotal</span><b>£{total.toFixed(2)}</b></div><div><span>Shipping</span><b>Calculated at checkout</b></div><div className="total"><span>Total</span><b>£{total.toFixed(2)}</b></div><div className="delivery-note"><Truck/><span>Estimated Delivery: 10–15 Days after design approval.</span></div><Link className="btn dark wide" to="/checkout">Continue to checkout</Link></aside></div>}
  </div>
}

export function Checkout(){
  const {items,total,clear}=useCart(); const [sent,setSent]=useState(false)
  const submit=(e:React.FormEvent)=>{e.preventDefault(); if(!items.length)return; setSent(true); clear()}
  if(sent)return <div className="narrow-page success"><span>✓</span><p className="eyebrow dark">Order enquiry received</p><h1>Thank you for your order.</h1><p>No payment was taken. Our team will confirm artwork, availability and secure payment instructions by email.</p><Link className="btn dark" to="/">Return home</Link></div>
  return <div className="checkout-page"><div><p className="eyebrow dark">Secure checkout</p><h1>Delivery details</h1><form id="checkout-form" className="checkout-form" onSubmit={submit}>
    {[['Full name','text','name'],['Email','email','email'],['Phone','tel','phone'],['Address','text','address'],['City','text','city'],['State / County','text','state'],['Postal code','text','postal'],['Country','text','country']].map(([label,type,name])=>{const c=name as string;return <label key={c}>{label}<input required type={type} name={c}/></label>})}
    <label className="full">Payment method<select><option value="">Payment will be confirmed by secure gateway</option><option>Stripe (integration required)</option><option>Razorpay (integration required)</option></select></label>
  </form></div><aside className="summary-card"><h3>Order summary</h3>{items.map((i,n)=><div key={n}><span>{i.product.name} × {i.quantity}</span><b>£{(i.product.price*i.quantity).toFixed(2)}</b></div>)}<div className="total"><span>Total</span><b>£{total.toFixed(2)}</b></div><p className="checkout-note">Estimated Delivery: 10–15 Days after final design approval and order confirmation.</p><button className="btn dark wide" type="submit" form="checkout-form" disabled={!items.length}>Submit order enquiry</button></aside></div>
}
