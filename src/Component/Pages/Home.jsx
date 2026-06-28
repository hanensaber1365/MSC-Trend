import React, { useEffect, useState } from 'react'
import carseul1 from "../../assets/image/carsuel-1.jpg"
import carseul2 from "../../assets/image/carsuel-2.jpg"
import carseul3 from "../../assets/image/carsuel-3.jpg"
import carseul4 from "../../assets/image/carsuel-4.jpg"
import axios from "axios"
import { Link, useNavigate } from 'react-router-dom'
import "../../../node_modules/slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import Slider from"react-slick"
export default function Home() {
  {/* Functions go to pages*/}
  let navigate=useNavigate();
  function goToMovie() {
    navigate("/movie");
  }
  function goToSeries() {
    navigate("/series");
  }
  function goToCartoon() {
    navigate("/cartoon");
  }
  {/* Api Movies*/}
  let [movie,setMovie]=useState([]);
  async function movieTrend() {
    let {data}=await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`);
    console.log(data.results);
    setMovie(data.results)
  }
  {/* Api Series*/}
  let [series,setSeries]=useState([]);
  async function seriesTrend() {
    let {data}=await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`);
    console.log(data.results);
    setSeries(data.results)
  }
  {/* Api Cartoons*/}
  let [cartoon,setCartoon]=useState([]);
  async function cartoonTrend() {
    let {data}=await axios.get(`https://api.sampleapis.com/cartoons/cartoons2D`);
    console.log(data);
    setCartoon(data)
  }
  useEffect(()=>{
    movieTrend();
    seriesTrend();
    cartoonTrend()
  },[])
  {/*slider*/}
  const settings={
    infinite:true,
    speed:1000,
    slidesToShow:4,
    slidesToScroll:1,
    autoplay:true,
    autoplaySpeed:1500,
    responsive:[
      {
        breakpoint:1024,
        settings:{slidesToShow:3,slidesToScroll:1}
      },
      {
        breakpoint:768,
        settings:{slidesToShow:2,slidesToScroll:1}
      },
      {
        breakpoint:480,
        settings:{slidesToShow:1,slidesToScroll:1}
      }
    ]
  }
  return<>
  <header>
    {/* Hero section*/}
    <div className="w-100 py-5">
      <div className="container ">
       <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active h-75  position-relative">
      <img src={carseul1} className="d-block w-100 h-50 rounded-5" />
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark" style={{opacity: "0.6", borderRadius:"1.5rem"}}>
        <div className="text-center text-white mb-4 container">
          <h1 className="fw-bold main-title">Trending Movies & TV Shows & Cartoons</h1>
          <p>Discover the hottest movies and series everyone is talking about.</p>
        </div>
      </div>
    </div>
    <div className="carousel-item h-75 position-relative">
      <img src={carseul2} className="d-block w-100  h-50 rounded-5" />
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark" style={{opacity: "0.6", borderRadius:"1.5rem"}}>
        <div className="text-center text-white mb-4 container">
          <h1 className="fw-bold main-title">Trending Movies & TV Shows & Cartoons</h1>
          <p>Enjoy the latest blockbusters and binge-worthy shows in one place.</p>
        </div>
      </div>
    </div>
    <div className="carousel-item h-75 position-relative">
      <img src={carseul3} className="d-block w-100  h-50 rounded-5" />
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark" style={{opacity: "0.6", borderRadius:"1.5rem"}}>
        <div className="text-center text-white mb-4 container">
          <h1 className="fw-bold main-title">Trending Movies & TV Shows & Cartoons</h1>
          <p>Stay up-to-date with trending entertainment from around the world.</p>
        </div>
      </div>
    </div>
    <div className="carousel-item h-75 position-relative">
      <img src={carseul4} className="d-block w-100  h-50 rounded-5"/>
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark" style={{opacity: "0.6", borderRadius:"1.5rem"}}>
        <div className="text-center text-white mb-4 container">
          <h1 className="fw-bold main-title">Trending Movies & TV Shows & Cartoons</h1>
          <p>Sit back, relax, and dive into endless streaming fun.</p>
        </div>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>

      </div>
    </div>
    {/* Movie section*/}
    <div className="w-100 mt-5">
      <div className="container bg-card p-3 px-5   rounded-pill border border-success-subtle shadow-lg d-flex align-items-center">
        <p className="h1 text-light text-start"><span className='text-main-color'><strong>M</strong></span>ovies</p>
        <button className='nav-link ms-auto' onClick={goToMovie}>See More</button>
      </div>
      <div className="container mt-5">
        <div className="row align-items-center">
          <Slider {...settings}>
            {movie.map((item,index)=>
            <div className='p-3' key={index}>
              <Link to={`/moviedetials/${item.id}`} className='text-decoration-none '>
              <div className="main-hover position-relative">
              <img src={'https://image.tmdb.org/t/p/w500/' + item.poster_path} className='w-100 h-75 rounded-3 ' />
              {/* container have bg*/}
              <div className="bg-color-img  rounded-3">
                {/*content on img*/}
                <div className="content overflow-hidden h-50 p-2">
                  <h5 className="text-light text-center">{item.title}</h5>
                  <p className="text-white-50 text-center">{item.overview ? item.overview.slice(0, 100) + '...' : ''}</p>
                </div>
              </div>
              {item.vote_average?<div className='p-3 bg-color text-light position-absolute top-0 end-0'>{item.vote_average?.toFixed(1)}</div>:""}
              </div>
              <h5 className='text-light text-center mt-3'>{item.title}</h5>
              </Link>
            </div>
            )}
          </Slider>
        </div>
      </div>
    </div>
    {/* Series section*/}
    <div className="w-100 mt-5">
      <div className="container bg-card p-3 px-5   rounded-pill border border-success-subtle shadow-lg d-flex align-items-center">
        <p className="h1 text-light text-start"><span className='text-main-color'><strong>S</strong></span>eries</p>
        <button className='nav-link  ms-auto' onClick={goToSeries}>See More</button>
      </div>
      <div className="container mt-5">
        <div className="row align-items-center">
          <Slider {...settings}>
            {series.map((item,index)=>
            <div className='p-3' key={index}>
              <Link to={`/seriesdetials/${item.id}`} className='text-decoration-none '>
              <div className="main-hover position-relative">
              <img src={'https://image.tmdb.org/t/p/w500/' + item.poster_path} className='w-100 h-75 rounded-3 ' />
              {/* container have bg*/}
              <div className="bg-color-img  rounded-3">
                {/*content on img*/}
                <div className="content overflow-hidden h-50 p-2">
                  <h5 className="text-light text-center">{item.name}</h5>
                  <p className="text-white-50 text-center">{item.overview ? item.overview.slice(0, 100) + '...' : ''}</p>
                </div>
              </div>
              {item.vote_average?<div className='p-3 bg-color text-light position-absolute top-0 end-0'>{item.vote_average?.toFixed(1)}</div>:""}
              </div>
              <h5 className='text-light text-center mt-3'>{item.name}</h5>
              </Link>
            </div>
            )}
          </Slider>
        </div>
      </div>
    </div>
    {/* Cartoon section*/}
    <div className="w-100 mt-5">
      <div className="container bg-card p-3 px-5   rounded-pill border border-success-subtle shadow-lg d-flex align-items-center">
        <p className="h1 text-light text-start"><span className='text-main-color'><strong>C</strong></span>artoon</p>
        <button className='nav-link  ms-auto' onClick={goToCartoon}>See More</button>
      </div>
      <div className="container mt-5">
        <div className="row align-items-center">
          <Slider {...settings}>
            {cartoon.map((item,index)=>
            item.image && item.image.trim() !== "" ?(<div className='p-3' key={index}>
              <Link to={`/cartoondetials/${item.id}`} className='text-decoration-none '>
              <div className="main-hover position-relative">
              <img src={item.image} className='w-100 h-75 rounded-3 ' />
              <div className="bg-color-img  rounded-3">
                {/*content on img*/}
                <div className="content overflow-hidden h-50 p-2">
                  <h5 className="text-light text-center">{item.title}</h5>
                </div>
              </div>
              {item.vote_average?<div className='p-3 bg-color text-light position-absolute top-0 end-0'>{item.vote_average?.toFixed(1)}</div>:""}
              </div>
              <h5 className='text-light text-center mt-3'>{item.title}</h5>
              </Link>
            </div>):null
            )}
          </Slider>
        </div>
      </div>
    </div>
  </header>
  </>
}
