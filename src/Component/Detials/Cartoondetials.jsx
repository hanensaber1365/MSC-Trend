import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Cartoondetials() {
    let {id}=useParams()
    let[cartoonDetials,setCartoonDetials]=useState({})
    async function detailsCartoon(id) {
        let{data}=await axios.get(`https://api.sampleapis.com/cartoons/cartoons2D/${id}`)
        console.log(data)
        setCartoonDetials(data)
    }
    useEffect(()=>{
        detailsCartoon(id)
    },[])
  return<>
  <div className="main-container py-5">
    <div className="container">
        <div className="row align-items-center">
            <div className="col-md-4">
                <img src={cartoonDetials.image} className='w-100 rounded-3 ' />
            </div>
            <div className="col-md-8">
                <div className="content m-3">
                <h3 className="text-light text-start mt-3">{cartoonDetials.title}</h3>
                <p className='h5 text-white-50 text-start mt-3'>{cartoonDetials.year}</p>
               <p className='h5 text-light text-start mt-2'>Number of Episodes : <span className='h6 text-white-50 text-start'>{cartoonDetials.episodes}</span></p>
                <p className='h5 text-main-color text-start mt-2'>Total Minutes : <span className='h6 text-white-50 text-start'>{cartoonDetials.runtime_in_minutes}</span></p>
                <div className='bg-card p-4 px-5 mt-4  rounded-5 border border-success-subtle shadow-lg'>
                    <div className='row '>
                    {cartoonDetials.genre?.map((item,index)=>(
                    <div className="col-md-3 p-2  rounded-pill bg-color text-light shadow text-center m-2" key={index}>{item}</div>
                    ))}
                    </div>
                </div>
                </div>
            </div>
        </div>
    </div>
  </div>
  
  </>
}
