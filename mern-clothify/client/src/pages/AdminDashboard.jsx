
import { useEffect, useState } from 'react'
import api from '../utils/axios'

export default function AdminDashboard(){
  const [products,setProducts]=useState([])
  const [name,setName]=useState('')
  const [price,setPrice]=useState(0)
  const [category,setCategory]=useState('')

  useEffect(()=>{ (async()=>{ const { data } = await api.get('/products'); setProducts(data.items) })() },[])

  const create = async () => {
    const { data } = await api.post('/products', { name, price, sizes:['M'], colors:['Black'], stock:10, category })
    setProducts([data, ...products])
  }

  return (
    <div style={{padding:24}}>
      <h2>Admin</h2>
      <div style={{display:'flex',gap:8}}>
        <input placeholder='name' value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder='price' type='number' value={price} onChange={e=>setPrice(+e.target.value)} />
        <input placeholder='categoryId' value={category} onChange={e=>setCategory(e.target.value)} />
        <button onClick={create}>Create</button>
      </div>
      <ul>
        {products.map(p=> <li key={p._id}>{p.name} - ₹{p.price}</li>)}
      </ul>
    </div>
  )
}
