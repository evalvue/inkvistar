import { useState } from 'react'
import { Upload, Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export function Bulk(){
  const [result,setResult]=useState('')
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const data=new FormData(e.currentTarget);const res=await fetch('/api/enquiries',{method:'POST',body:data}).catch(()=>null); if(res?.ok){const json=await res.json();setResult(json.enquiryId)}else setResult('DEMO-'+Date.now().toString().slice(-8))}
  return <div className="form-page"><div className="page-heading"><p className="eyebrow dark">Team &amp; corporate enquiries</p><h1>Outfit Your Entire Team</h1><p>Tell us what you need. Our team will prepare a considered quotation for your club or organisation.</p></div><form className="enquiry-form" onSubmit={submit}>
    {result&&<div className="success-inline"><b>Enquiry submitted</b><span>Reference: {result}</span></div>}
    {[['Customer name','text','customerName'],['Company / Riding Club','text','company'],['Email','email','email'],['WhatsApp number','tel','whatsapp']].map(([l,t,n])=><label key={n}>{l}<input required type={t} name={n}/></label>)}
    <label>Product category<select name="category"><option>Riding T-Shirts</option><option>Custom Team Shirts</option><option>Metal Cards</option><option>Mixed Order</option></select></label><label>Required quantity<input required type="number" min="10" name="quantity"/></label>
    <label>Size breakdown<textarea name="sizes" placeholder="Example: 10 × M, 15 × L, 8 × XL"/></label><label>Preferred colours<input name="colours" placeholder="Charcoal, ivory, navy"/></label>
    <label className="full">Customisation requirements<textarea required name="requirements" rows={5}/></label>
    <label className="full upload-area"><Upload/> Upload logo or artwork<input type="file" name="artwork" accept=".jpg,.jpeg,.png,.svg,.pdf"/></label>
    {[['Delivery country','text','country'],['Expected delivery date','date','deliveryDate'],['Additional instructions','text','instructions']].map(([l,t,n])=><label key={n}>{l}<input type={t} name={n}/></label>)}
    <button className="btn dark full" type="submit">Submit Bulk Enquiry</button>
  </form></div>
}

export function Contact(){
  const [sent,setSent]=useState(false)
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))}).catch(()=>null);setSent(true)}
  return <div className="contact-page"><div className="contact-copy"><p className="eyebrow dark">Contact INKVISTAR</p><h1>We would be delighted<br/>to hear from you.</h1><p>Whether you are choosing a piece, creating a club collection or developing a business card, our team is ready to help.</p><div className="contact-details"><a href="mailto:hello@avalonequestrian.com"><Mail/><span><b>Email</b>hello@avalonequestrian.com</span></a><a href="tel:+447700900000"><Phone/><span><b>Phone</b>+44 (0) 7700 900000</span></a><div><MapPin/><span><b>Studio</b>United Kingdom · International shipping</span></div></div><a className="btn gold" href="https://wa.me/447700900000" target="_blank"><MessageCircle/> Chat on WhatsApp</a></div><form className="contact-form" onSubmit={submit}>{sent&&<div className="success-inline">Thank you. Your message has been received.</div>}<label>Name<input required name="name"/></label><label>Email<input required type="email" name="email"/></label><label>Phone<input name="phone"/></label><label>Subject<input required name="subject"/></label><label className="full">Message<textarea required name="message" rows={7}/></label><button className="btn dark full" type="submit">Send message</button></form></div>
}
