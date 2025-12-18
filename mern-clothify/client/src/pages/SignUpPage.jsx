
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { register, profile } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

export default function SignUpPage(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [msg,setMsg]=useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const submit = async ()=>{
    try {
      await dispatch(register({ name, email, password })).unwrap()
      await dispatch(profile())
      navigate('/')
    } catch (err) {
      setMsg(err.message)
    }
  }
  return (
    <div style={{padding:24}}>
      <h2>Sign Up</h2>
      <input placeholder='name' value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit}>Sign Up</button>
      {msg && <p>{msg}</p>}
    </div>
  )
}
