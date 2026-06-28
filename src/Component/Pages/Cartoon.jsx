import axios from 'axios';
import React, { useEffect, useState } from 'react'
import image2 from "../../assets/image/pexels-teresa-jang-6930116-16169361.jpg"
import { Link } from 'react-router-dom';
export default function Cartoon() {
  {/* Api Cartoons*/}
  let [cartoon,setCartoon]=useState([]);
  async function cartoonTrend() {
    let {data}=await axios.get(`https://api.sampleapis.com/cartoons/cartoons2D`);
    console.log(data);
    setCartoon(data)
  }
  useEffect(()=>{
      cartoonTrend()
    },[])
  return <>
  <div className="w-100 mt-5">
      <div className="container bg-card p-3 px-5   rounded-pill border border-success-subtle shadow-lg text-center">
        <p className="h1 text-light text-center"><span className='text-main-color'><strong>C</strong></span>artoon</p>
      </div>
      <div className="container mt-5">
        <div className="row align-items-center">
            {cartoon.map((item,index)=>
            item.image && item.image.trim() !== "" ?(<div className='p-3  col-sm-6 col-md-4 col-xl-3' key={index}>
              <Link to={`/cartoondetials/${item.id}`} className='text-decoration-none '>
              <div className="main-hover position-relative">
              <img src={item.image} className='w-100 h-75 rounded-3 ' />
              <div className="bg-color-img  rounded-3">
                {/*content on img*/}
                <div className="content overflow-hidden h-50 p-2">
                  <h4 className="text-light text-center">{item.title}</h4>
                </div>
              </div>
              {item.vote_average?<div className='p-3 bg-color text-light position-absolute top-0 end-0'>{item.vote_average?.toFixed(1)}</div>:""}
              </div>
              <h5 className='text-light text-center mt-3'>{item.title}</h5>
              </Link>
            </div>):(<div className='p-3  col-sm-6 col-md-4 col-xl-3' key={index}>
              <img src={image2} className='w-100 h-75 rounded-3 ' />
              <h5 className='text-light text-center mt-3'>Tom & Gary </h5>
            </div>)
            )}
        </div>
      </div>
    </div>
  </>
}
