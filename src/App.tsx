import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Designer from './pages/Designer'
import CardDesigner from './pages/CardDesigner'
import { Cart, Checkout } from './pages/Commerce'
import { Bulk, Contact } from './pages/BulkAndContact'
import { Account } from './pages/Account'
import Admin from './pages/Admin'
import { About, FAQ, Policy, InfoPage } from './pages/Info'
import MetalCards from './pages/MetalCards'
import { products } from './data/products'

function ProductDesignerRoute() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  if (product?.category === 'Metal Cards') return <Navigate to={`/customise/card/${product.id}`} replace/>
  return <Designer/>
}

export default function App(){
  return <Routes>
    <Route path="/admin" element={<Admin/>}/>
    <Route element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path="shop" element={<Shop/>}/>
      <Route path="shop/:type" element={<Shop/>}/>
      <Route path="metal-cards" element={<MetalCards/>}/>
      <Route path="product/:id" element={<ProductDetail/>}/>
      <Route path="customise" element={<Designer/>}/>
      <Route path="customise/card" element={<CardDesigner/>}/>
      <Route path="customise/card/:id" element={<CardDesigner/>}/>
      <Route path="customise/:id" element={<ProductDesignerRoute/>}/>
      <Route path="bulk" element={<Bulk/>}/>
      <Route path="cart" element={<Cart/>}/>
      <Route path="checkout" element={<Checkout/>}/>
      <Route path="account" element={<Account/>}/>
      <Route path="contact" element={<Contact/>}/>
      <Route path="about" element={<About/>}/>
      <Route path="faq" element={<FAQ/>}/>
      <Route path="delivery" element={<Policy type="delivery"/>}/>
      <Route path="returns" element={<Policy type="returns"/>}/>
      <Route path="privacy" element={<Policy type="privacy"/>}/>
      <Route path="terms" element={<Policy type="terms"/>}/>
      <Route path="design-guide" element={<InfoPage title="Custom Design Guide"><h2>Artwork preparation</h2><p>Use high-resolution PNG or JPG, or vector SVG/PDF artwork. Ensure logos have clear contrast and that important text remains legible.</p><h2>Approval</h2><p>Every submitted design should be reviewed for placement and finish before production begins.</p></InfoPage>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Route>
  </Routes>
}
