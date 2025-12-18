
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import api from '../utils/axios'

export default function CheckoutPage(){
  const { items } = useSelector(s => s.cart)
  const [address, setAddress] = useState({ fullName:'', line1:'', city:'', state:'', country:'', zip:'', phone:'' })
  const [msg,setMsg] = useState('')

  useEffect(()=>{ setMsg('') }, [items])

  const placeOrder = async () => {
    try {
      const orderItems = items.map(i => ({ product: i.product, qty: i.qty, price: i.price, name: i.name, size: i.size, color: i.color }))
      const { data } = await api.post('/orders', { orderItems, shippingAddress: address, paymentMethod: 'COD' })
      setMsg('Order placed: '+data._id)
    } catch (err) {
      setMsg(err.response?.data?.message || err.message)
    }
  }

  return (
    <div style={{padding:24}}>
      <h2>Checkout</h2>
      <div style={{display:'grid',gap:8,maxWidth:360}}>
        {Object.keys(address).map(key => (
          <input key={key} placeholder={key} value={address[key]} onChange={e=>setAddress({...address,[key]:e.target.value})} />
        ))}
      </div>
      <button onClick={placeOrder}>Place Order (COD)</button>
      {msg && <p>{msg}</p>}
    </div>
  )
}
