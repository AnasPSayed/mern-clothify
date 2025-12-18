
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, clearCart } from '../features/cart/cartSlice'
import { Link } from 'react-router-dom'

export default function CartPage(){
  const { items } = useSelector(s => s.cart)
  const dispatch = useDispatch()
  const total = items.reduce((a,c)=>a+c.price*c.qty,0)
  return (
    <div style={{padding:24}}>
      <h2>Cart</h2>
      {items.length===0 ? <p>No items</p> : (
        <>
          {items.map((i,idx)=> (
            <div key={idx} style={{display:'flex',gap:12,alignItems:'center'}}>
              <div style={{flex:1}}>{i.name} ({i.size}/{i.color}) x {i.qty}</div>
              <div>₹{i.price*i.qty}</div>
              <button onClick={()=>dispatch(removeFromCart(idx))}>Remove</button>
            </div>
          ))}
          <hr/>
          <p><b>Total:</b> ₹{total}</p>
          <Link to="/checkout">Proceed to Checkout</Link>
          <button onClick={()=>dispatch(clearCart())}>Clear Cart</button>
        </>
      )}
    </div>
  )
}
