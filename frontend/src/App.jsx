import React from 'react'
import {Routes,Route, Navigate} from 'react-router'
import Register from './Pages/RegisterPage'
import Login from './Pages/LoginPage'
import HomePage from './Pages/HomePage'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { checkAuth } from './store/Slicer/authSlice'
import AdminPanel from './Pages/AdminPanel'

const App = () => {

  const {isAuthenticated} = useSelector((state)=>state.auth);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(checkAuth());
  },[dispatch]) 

  console.log(isAuthenticated);

  return (
    <>
    <Routes>
      <Route path='/' element ={isAuthenticated?<HomePage/>:<Navigate to='/register'/>}></Route>
      <Route path='/login' element ={isAuthenticated?<Navigate to='/'/>:<Login/>}></Route>
      <Route path='/register' element ={(isAuthenticated.role=='user')?<Navigate to='/'/>:<Register/>}></Route>
      <Route path='/register' element ={(isAuthenticated.role=='admin')?<Navigate to='/admin'/>:<AdminPanel/>}></Route>
    </Routes>
    </>
  )
}

export default App