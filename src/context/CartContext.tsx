import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'

export type CartItem = { product: Product; quantity: number; size: string; colour: string }
type CartContextType = { items: CartItem[]; addItem:(item:CartItem)=>void; removeItem:(index:number)=>void; clear:()=>void; total:number; count:number }
const CartContext=createContext<CartContextType|null>(null)

export function CartProvider({children}:{children:ReactNode}) {
  const [items,setItems]=useState<CartItem[]>(()=>{ try{return JSON.parse(localStorage.getItem('avalon-cart')||'[]')}catch{return[]} })
  useEffect(()=>localStorage.setItem('avalon-cart',JSON.stringify(items)),[items])
  const addItem=(item:CartItem)=>setItems(v=>[...v,item])
  const removeItem=(index:number)=>setItems(v=>v.filter((_,i)=>i!==index))
  const clear=()=>setItems([])
  const total=items.reduce((sum,i)=>sum+i.product.price*i.quantity,0)
  return <CartContext.Provider value={{items,addItem,removeItem,clear,total,count:items.reduce((n,i)=>n+i.quantity,0)}}>{children}</CartContext.Provider>
}
export function useCart(){ const ctx=useContext(CartContext); if(!ctx) throw new Error('useCart requires CartProvider'); return ctx }
