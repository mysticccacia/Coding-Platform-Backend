import { configureStore } from '@reduxjs/toolkit'
import authReducer from "./Slicer/authSlice"

const store =  configureStore({
  reducer: {
    auth: authReducer,
  },
})

export default store;