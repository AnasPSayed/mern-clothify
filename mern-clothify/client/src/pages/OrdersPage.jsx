
import { useEffect, useState } from 'react'
import api from '../utils/axios'

export default function OrdersPage(){
  const [orders,setOrders] = useState([])
  useEffect(()=>{ (async()=>{ const { data } = await api.get('/orders/mine'); setOrders(data) })() },[])
  return (
    <div style={{padding:24}}>
      <h2>My Orders</h2>
      {orders.map(o=> (
        <div key={o._id} style={{border:'1px solid #ddd',padding:12,marginBottom:8}}>
          <div><b>Status:</b> {o.status} | <b>Total:</b> ₹{o.totalPrice}</div>
          <ul>
            {o.orderItems.map((it,idx)=> <li key={idx}>{it.name} x {it.qty}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}
