
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProduct } from '../features/products/productSlice'
import { useParams } from 'react-router-dom'
import { addToCart } from '../features/cart/cartSlice'

export default function ProductDetail(){
  const { id } = useParams()
  const dispatch = useDispatch()
  const product = useSelector(s => s.products.current)
  const [qty, setQty] = useState(1)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  useEffect(()=>{ dispatch(fetchProduct(id)) },[dispatch,id])
  if(!product) return <p style={{padding:24}}>Loading...</p>
  return (
    <div style={{padding:24}}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>₹{product.price}</p>
      <div>
        <label>Size: </label>
        <select onChange={e=>setSize(e.target.value)} defaultValue="">
          <option value="" disabled>Select</option>
          {product.sizes?.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label>Color: </label>
        <select onChange={e=>setColor(e.target.value)} defaultValue="">
          <option value="" disabled>Select</option>
          {product.colors?.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label>Qty: </label>
        <input type="number" value={qty} min={1} onChange={e=>setQty(+e.target.value)} />
      </div>
      <button onClick={()=>dispatch(addToCart({ product: id, name: product.name, qty, price: product.price, size, color }))}>Add to Cart</button>
    </div>
  )
}
