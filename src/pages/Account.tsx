import { useState } from 'react'
import { User, Package, Mail, Palette, MapPin, LogOut } from 'lucide-react'

export function Account(){
  const [logged,setLogged]=useState(false)
  if(!logged)return <div className="auth-page"><div className="auth-card"><p className="eyebrow dark">Customer account</p><h1>Welcome back</h1><form onSubmit={e=>{e.preventDefault();setLogged(true)}}><label>Email<input required type="email"/></label><label>Password<input required type="password"/></label><button className="btn dark wide">Sign in</button></form><p>New to INKVISTAR? <button className="link-button" onClick={()=>setLogged(true)}>Create an account</button></p></div></div>
  return <div className="account-page"><aside><h2><User/> My account</h2>{[[Package,'My Orders'],[Mail,'My Enquiries'],[Palette,'Saved Designs'],[MapPin,'Addresses'],[LogOut,'Logout']].map(([Icon,name])=>{const I=Icon as typeof User;return <button key={String(name)} onClick={()=>{if(name==='Logout')setLogged(false)}}><I/>{String(name)}</button>})}</aside><section><p className="eyebrow dark">Overview</p><h1>Good afternoon</h1><div className="account-stats"><div><b>0</b><span>Orders</span></div><div><b>0</b><span>Enquiries</span></div><div><b>0</b><span>Saved designs</span></div></div><div className="empty account-empty"><Package/><h3>No orders yet</h3><p>When you place an order, its status and tracking information will appear here.</p></div></section></div>
}
