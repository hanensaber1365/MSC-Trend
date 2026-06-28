import React, { useEffect, useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout'
import Login from './Component/Auth/Login/Login'
import Register from './Component/Auth/Register/Register'
import Logout from './Component/Auth/Logout/Logout'
import Home from './Component/Pages/Home'
import Movie from './Component/Pages/Movie'
import Series from './Component/Pages/Series'
import Cartoon from './Component/Pages/Cartoon'
import Search from './Component/Pages/Search'
import {Toaster} from "react-hot-toast"
import Moviedetials from './Component/Detials/Moviedetials'
import Seriesdetials from './Component/Detials/Seriesdetials'
import Cartoondetials from './Component/Detials/Cartoondetials'
import {jwtDecode}from "jwt-decode"
export default function App() {
  let [tokenDecoded,setTokenDecoded]=useState(null)
  function decodeToken() {
    let encoded=localStorage.getItem("token");
    let decoded=jwtDecode(encoded)
    console.log(decoded)
    setTokenDecoded(decoded)
  }
  let routers=createBrowserRouter([
    {path:"", element:<Layout tokenDecoded={tokenDecoded} setTokenDecoded={setTokenDecoded} />,children:[
      {index:true,element:<Login decodedToken={decodeToken}/>},
      {path:"register",element:<Register/>},
      {path:"logout",element:<Logout/>},
      {path:"home",element:<Home/>},
      {path:"movie",element:<Movie/>},
      {path:"series",element:<Series/>},
      {path:"cartoon",element:<Cartoon/>},
      {path:"search",element:<Search/>},
      {path:"moviedetials/:id",element:<Moviedetials/>},
      {path:"seriesdetials/:id",element:<Seriesdetials/>},
      {path:"cartoondetials/:id",element:<Cartoondetials/>},
    ]}
  ])
  useEffect(()=>{
    if(localStorage.getItem("token")!=null){
      decodeToken()
    }
  },[])
  return <>
  <Toaster></Toaster>
  <RouterProvider router={routers}/>
  </>
}
