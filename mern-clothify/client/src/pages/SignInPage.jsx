
import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { login, profile } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

export default function SignInPage(){
  const [email,setEmail]=useState('admin@clothify.com')
  const [password,setPassword]=useState('Admin@123')
  const [msg,setMsg]=useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const submit = async ()=>{
    try {
      await dispatch(login({ email, password })).unwrap()
      await dispatch(profile())
      navigate('/')
    } catch (err) {
      setMsg(err.message)
    }
  }
  useEffect(()=>{ setMsg('') },[])
  return (
    <div style={{padding:24}}>
      <h2>Sign In</h2>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit}>Sign In</button>
      {msg && <p>{msg}</p>}
    </div>
  )
}
