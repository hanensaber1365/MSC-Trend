import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Series() {
  {/* Api Series*/}
  let [series,setSeries]=useState([]);
  async function seriesTrend() {
    let {data}=await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`);
    console.log(data.results);
    setSeries(data.results)
  }
  useEffect(()=>{
      seriesTrend();
    },[])
  return<>
  <div className="w-100 mt-5 ">
      <div className="container bg-card p-3 px-5   rounded-pill border border-success-subtle shadow-lg text-center">
        <p className="h1 text-light text-center"><span className='text-main-color'><strong>S</strong></span>eries</p>
      </div>
      <div className="container mt-5">
        <div className="row align-items-center">
            {series.map((item,index)=>
            <div className='p-3 col-sm-6 col-md-4 col-xl-3' key={index}>
              <Link to={`/seriesdetials/${item.id}`} className='text-decoration-none '>
              <div className="main-hover position-relative">
              <img src={'https://image.tmdb.org/t/p/w500/' + item.poster_path} className='w-100 h-75 rounded-3  ' />
               {/* container have bg*/}
              <div className="bg-color-img  rounded-3">
                {/*content on img*/}
                <div className="content overflow-hidden h-50 p-2">
                  <h4 className="text-light text-center">{item.name}</h4>
                  <p className="text-white-50 text-center">{item.overview ? item.overview.slice(0, 100) + '...' : ''}</p>
                </div>
              </div>
              {item.vote_average?<div className='p-3 bg-color text-light position-absolute top-0 end-0'>{item.vote_average?.toFixed(1)}</div>:""}
              </div>
              <h5 className='text-light text-center mt-3'>{item.name}</h5>
              </Link>
            </div>
            )}
        </div>
      </div>
    </div>
  </>
}
