
import { createSlice } from '@reduxjs/toolkit'

const initial = JSON.parse(localStorage.getItem('cart') || '[]')

const slice = createSlice({
  name: 'cart',
  initialState: { items: initial },
  reducers: {
    addToCart(state, action) {
      const item = action.payload
      const existing = state.items.find(i => i.product === item.product && i.size === item.size && i.color === item.color)
      if (existing) existing.qty += item.qty
      else state.items.push(item)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i, idx) => idx !== action.payload)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    clearCart(state) {
      state.items = []
      localStorage.setItem('cart', '[]')
    }
  }
})

export const { addToCart, removeFromCart, clearCart } = slice.actions
export default slice.reducer
