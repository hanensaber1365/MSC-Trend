import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Seriesdetials() {
    let {id}=useParams()
    let[seriesDetials,setSeriesDetials]=useState({})
    async function detailsSeries(id) {
        let{data}=await axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=44ee5523e457e74020effc2bddc4592e`)
        console.log(data)
        setSeriesDetials(data)
    }
    useEffect(()=>{
        detailsSeries(id)
    },[])
  return<>
  <div className="main-container py-5 ">
    <div className="container">
        <div className="row align-items-center">
            <div className="col-md-4">
                <img src={'https://image.tmdb.org/t/p/w500/' +seriesDetials.poster_path} className='w-100  rounded-3  ' />
            </div>
            <div className="col-md-8">
                <div className="content m-3">
                <h3 className="text-light text-start mt-3">{seriesDetials.name}</h3>
                <p className='h5 text-white-50 text-start mt-3'>{seriesDetials.last_air_date}</p>
                <p className='h4 text-white text-start mt-2'>{seriesDetials.vote_average?seriesDetials.vote_average?.toFixed(2):null}/<span className='h5 text-white-50 text-start'>10</span></p>
                <p className='h5 text-main-color text-start mt-2'>Total Votes: <span className='h6 text-white-50 text-start'>{seriesDetials.vote_count}</span></p>
                <div className='bg-card p-4 px-5 mt-4  rounded-5 border border-success-subtle shadow-lg'>
                    <p className="text-light ">{seriesDetials.overview}</p>
                    <div className='row mt-2'>
                    {seriesDetials.genres?.map((item,index)=>(
                    <div className="col-md-3 p-2  rounded-pill bg-color text-light text-center shadow m-2" key={index}>{item.name}</div>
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
