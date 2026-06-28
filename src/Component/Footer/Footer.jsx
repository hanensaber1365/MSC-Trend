import React from 'react'
import logo from "../../assets/image/LogoMakr-1md3yo.png";
export default function Footer() {
  return <>
  <footer className='py-5 '> 
    <div className="bg-card container p-3 rounded-pill border border-success-subtle shadow-lg text-center">
      <div className='row align-items-center '>
        <div className=' col-lg-6 text-center text-lg-start '>
      <img src={logo}  />
      </div>
      <div className=' col-lg-6'>
      <p className='text-center m-auto text-white-50'>Copyright©2025 hanen.farahat1365@gmail.com. All rights reserved.</p>
      </div>
    </div>
  </div>
  </footer>
  </>
}
