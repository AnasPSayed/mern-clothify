
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/axios'

export const login = createAsyncThunk('auth/login', async (cred) => {
  const { data } = await api.post('/auth/login', cred)
  localStorage.setItem('token', data.token)
  return data
})

export const register = createAsyncThunk('auth/register', async (info) => {
  const { data } = await api.post('/auth/register', info)
  localStorage.setItem('token', data.token)
  return data
})

export const profile = createAsyncThunk('auth/profile', async () => {
  const { data } = await api.get('/auth/profile')
  return data
})

const slice = createSlice({
  name: 'auth',
  initialState: { token: localStorage.getItem('token'), user: null },
  reducers: {
    logout(state) { state.token = null; state.user = null; localStorage.removeItem('token') }
  },
  extraReducers: builder => {
    builder
      .addCase(login.fulfilled, (state, action) => { state.token = action.payload.token })
      .addCase(register.fulfilled, (state, action) => { state.token = action.payload.token })
      .addCase(profile.fulfilled, (state, action) => { state.user = action.payload })
  }
})

export const { logout } = slice.actions
export default slice.reducer
