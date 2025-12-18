
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/axios'

export const fetchProducts = createAsyncThunk('products/fetch', async (params) => {
  const { data } = await api.get('/products', { params })
  return data
})

export const fetchProduct = createAsyncThunk('products/one', async (id) => {
  const { data } = await api.get(`/products/${id}`)
  return data
})

const slice = createSlice({
  name: 'products',
  initialState: { list: [], total: 0, page: 1, pages: 1, current: null, status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading' })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload.items
        state.total = action.payload.total
        state.page = action.payload.page
        state.pages = action.payload.pages
      })
      .addCase(fetchProduct.fulfilled, (state, action) => { state.current = action.payload })
  }
})

export default slice.reducer
