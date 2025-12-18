
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children, admin }) {
  const { token, user } = useSelector(s => s.auth)
  if (!token) return <Navigate to="/signin" />
  if (admin && user?.role !== 'admin') return <Navigate to="/" />
  return children
}
