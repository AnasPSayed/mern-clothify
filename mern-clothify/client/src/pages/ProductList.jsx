
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productSlice'
import { Link } from 'react-router-dom'

export default function ProductList(){
  const dispatch = useDispatch()
  const { list, status } = useSelector(s => s.products)
  useEffect(()=>{ dispatch(fetchProducts({})) },[dispatch])
  return (
    <div style={{padding:24}}>
      <h2>Products</h2>
      {status==='loading' && <p>Loading...</p>}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:16}}>
        {list.map(p=> (
          <div key={p._id} style={{border:'1px solid #ddd',padding:12}}>
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <Link to={`/products/${p._id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
