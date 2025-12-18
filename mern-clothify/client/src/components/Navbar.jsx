
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'

export default function Navbar() {
  const { user } = useSelector(s => s.auth)
  const cartCount = useSelector(s => s.cart.items.reduce((a,c)=>a+c.qty,0))
  const dispatch = useDispatch()
  return (
    <nav style={{display:'flex',gap:16,padding:12,borderBottom:'1px solid #ddd'}}>
      <Link to="/">Clothify</Link>
      <Link to="/products">Shop</Link>
      <Link to="/cart">Cart ({cartCount})</Link>
      {user ? (
        <>
          <Link to="/orders">My Orders</Link>
          <button onClick={()=>dispatch(logout())}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/signin">Sign In</Link>
          <Link to="/signup">Sign Up</Link>
        </>
      )}
    </nav>
  )
}
