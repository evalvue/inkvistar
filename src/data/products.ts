export type Product = {
  id: string
  name: string
  category: 'Riding Apparel' | 'Metal Cards' | 'Team Apparel'
  price: number
  image: string
  images: string[]
  colours: string[]
  sizes: string[]
  customizable: boolean
  material: string
  description: string
  badge?: string
}

export const products: Product[] = [
  { id:'heritage-tee', name:'The Heritage Riding Tee', category:'Riding Apparel', price:48, image:'/images/black-tee.jpg', images:['/images/black-tee.jpg','/images/fashion.jpg'], colours:['Charcoal','Ivory','Black','Sage'], sizes:['XS','S','M','L','XL','XXL','XXXL'], customizable:true, material:'240gsm premium combed cotton', description:'A refined everyday riding tee with a soft hand-feel, athletic drape and durable premium print finish.', badge:'Bestseller' },
  { id:'club-polo', name:'Equestrian Club Polo', category:'Team Apparel', price:62, image:'/images/clothing.jpg', images:['/images/clothing.jpg','/images/fashion.jpg'], colours:['Black','Navy','Ivory'], sizes:['XS','S','M','L','XL','XXL'], customizable:true, material:'Pique cotton with moisture control', description:'A polished polo designed for clubs, teams and competition days.' },
  { id:'midnight-metal', name:'Midnight Brushed Metal Card', category:'Metal Cards', price:79, image:'/images/metal.jpg', images:['/images/metal.jpg','/images/gold.jpg'], colours:['Black','Silver','Gold'], sizes:['Standard'], customizable:true, material:'0.5mm stainless steel', description:'Precision-engraved stainless steel card with a premium brushed finish and optional NFC integration.', badge:'New' },
  { id:'champion-shirt', name:'Champion Competition Shirt', category:'Riding Apparel', price:54, image:'/images/fashion.jpg', images:['/images/fashion.jpg','/images/clothing.jpg'], colours:['White','Black','Taupe'], sizes:['XS','S','M','L','XL','XXL'], customizable:true, material:'Breathable performance cotton blend', description:'Competition-ready comfort with elegant construction and long-lasting colour.' },
  { id:'gold-signet', name:'Gold Signet Metal Card', category:'Metal Cards', price:89, image:'/images/gold.jpg', images:['/images/gold.jpg','/images/metal.jpg'], colours:['Gold','Rose Gold'], sizes:['Standard'], customizable:true, material:'Gold-finish stainless steel', description:'A distinctive personal or business card with deep engraving and a mirror-polished edge.' },
  { id:'team-performance', name:'Team Performance Shirt', category:'Team Apparel', price:58, image:'/images/team-riders.jpg', images:['/images/team-riders.jpg','/images/clothing.jpg'], colours:['Charcoal','Burgundy','Navy'], sizes:['XS','S','M','L','XL','XXL','XXXL'], customizable:true, material:'Technical performance jersey', description:'Built for riding schools and equestrian teams, with flexible fit and full custom artwork.' },
]
