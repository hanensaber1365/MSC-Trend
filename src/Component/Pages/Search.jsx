import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from 'react-router-dom';

export default function Search() {
  const navigate = useNavigate(); 
  {/* Api Movies*/}
  let [movie, setMovie] = useState([]);
  async function movieTrend() {
    let { data } = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`);
    setMovie(data.results)
  }

  {/* Api Series*/}
  let [series, setSeries] = useState([]);
  async function seriesTrend() {
    let { data } = await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`);
    setSeries(data.results)
  }

  {/* Api Cartoons*/}
  let [cartoon, setCartoon] = useState([]);
  async function cartoonTrend() {
    let { data } = await axios.get(`https://api.sampleapis.com/cartoons/cartoons2D`);
    setCartoon(data)
  }

  useEffect(() => {
    movieTrend();
    seriesTrend();
    cartoonTrend()
  }, [])

  {/*Function search */}
  let [searchResult, setSearchResult] = useState([]);
  let [searchKey, setSearchKey] = useState('');

  function searchByName(e) {
    const key = e.target.value.toLowerCase();
    setSearchKey(key);

    const allItems = [
      ...movie.map(m => ({
        type: "movie",
        title: m.title || m.name,
        image: m.poster_path ? 'https://image.tmdb.org/t/p/w500/' + m.poster_path : '',
        id: m.id,
        overview: m.overview,
        vote_average: m.vote_average
      })),
      ...series.map(s => ({
        type: "series",
        title: s.name,
        image: s.poster_path ? 'https://image.tmdb.org/t/p/w500/' + s.poster_path : '',
        id: s.id,
        overview: s.overview,
        vote_average: s.vote_average
      })),
      ...cartoon.map(c => ({
        type: "cartoon",
        title: c.title,
        image: c.image || '',
        id: c.id,
        overview: c.description || "No overview available",
        vote_average: c.vote_average
      }))
    ];

    const filtered = allItems.filter(item =>
      item.title && item.title.toLowerCase().includes(key)
    );

    setSearchResult(filtered);
  }

  function highlightText(text, searchKey) {
    if (!searchKey) return text;
    const regex = new RegExp(`(${searchKey})`, "gi");
    return text.replace(regex, '<span style="color:red;">$1</span>');
  }

  function goToDetails(item) {
    if (item.type === "movie") navigate(`/moviedetials/${item.id}`);
    else if (item.type === "series") navigate(`/seriesdetials/${item.id}`);
    else if (item.type === "cartoon") navigate(`/cartoondetials/${item.id}`);
  }

  const itemsToShow = searchResult.length > 0 ? searchResult : [
    ...movie.map(m => ({ type: "movie", title: m.title || m.name, image: m.poster_path ? 'https://image.tmdb.org/t/p/w500/' + m.poster_path : '', id: m.id })),
    ...series.map(s => ({ type: "series", title: s.name, image: s.poster_path ? 'https://image.tmdb.org/t/p/w500/' + s.poster_path : '', id: s.id })),
    ...cartoon.map(c => ({ type: "cartoon", title: c.title, image: c.image || '', id: c.id }))
  ];

  return <>
    <div className="w-100 mt-5">
      <div className="container bg-card p-3 px-5 rounded-pill border border-success-subtle shadow-lg text-center d-flex">
        <label htmlFor="search" className='text-light fa-2x me-2'><FontAwesomeIcon icon={faMagnifyingGlass} /></label>
        <input id='search' type='search' placeholder='Search by name' className='form-control p-2 px-4 bg-success-subtle border border-success rounded-pill' onChange={searchByName} />
      </div>

      <div className="container mt-5">
        <div className="row align-items-center">

          {searchResult.length > 0 ? (
            searchResult.map((item, index) => (
              <div className='p-3 col-sm-6 col-md-4 col-xl-3' key={index}>
                <div className="main-hover position-relative">
                  <img
                    src={item.image || 'https://via.placeholder.com/500x750?text=No+Image'}
                    className='w-100 h-75 rounded-3'
                  />
                  
                  <div
                    className="bg-color-img rounded-3"
                    onClick={() => goToDetails(item)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="content overflow-hidden h-50 p-2">
                      <h4 className="text-light text-center"
                        dangerouslySetInnerHTML={{
                          __html: highlightText(item.title, searchKey)
                        }} />
                      <p className="text-white-50 text-center small">
                        {item.overview ? item.overview.slice(0, 100) + '...' : ''}
                      </p>
                    </div>
                  </div>

                  {item.vote_average ?
                    <div className='p-3 bg-color text-light position-absolute top-0 end-0'>
                      {item.vote_average?.toFixed(1)}
                    </div> : ""}
                </div>
                <h5 className='text-light text-center mt-3'
                  dangerouslySetInnerHTML={{
                    __html: highlightText(item.title, searchKey)
                  }}>
                </h5>
              </div>
            ))
          ) : (
            <>
              {movie.map((item, index) => (
                <div className='p-3 col-sm-6 col-md-4 col-xl-3' key={index}>
                  <div className="main-hover position-relative">
                    <img
                      src={'https://image.tmdb.org/t/p/w500/' + item.poster_path}
                      className='w-100 h-75 rounded-3'
                    />
                    <div className="bg-color-img rounded-3"
                      onClick={() => navigate(`/moviedetials/${item.id}`)}
                      style={{ cursor: "pointer" }}>
                      <div className="content overflow-hidden h-50 p-2">
                        <h4 className="text-light text-center">{item.title}</h4>
                        <p className="text-white-50 text-center">{item.overview ? item.overview.slice(0, 100) + '...' : ''}</p>
                      </div>
                    </div>
                    {item.vote_average ?
                      <div className='p-3 bg-color text-light position-absolute top-0 end-0'>
                        {item.vote_average?.toFixed(1)}
                      </div> : ""}
                  </div>
                  <h5 className='text-light text-center mt-3'>{item.title}</h5>
                </div>
              ))}

              {series.map((item, index) => (
                <div className='p-3 col-sm-6 col-md-4 col-xl-3' key={index}>
                  <div className="main-hover position-relative">
                    <img
                      src={'https://image.tmdb.org/t/p/w500/' + item.poster_path}
                      className='w-100 h-75 rounded-3'
                    />
                    <div className="bg-color-img rounded-3"
                      onClick={() => navigate(`/seriesdetials/${item.id}`)}
                      style={{ cursor: "pointer" }}>
                      <div className="content overflow-hidden h-50 p-2">
                        <h4 className="text-light text-center">{item.name}</h4>
                        <p className="text-white-50 text-center">{item.overview ? item.overview.slice(0, 100) + '...' : ''}</p>
                      </div>
                    </div>
                    {item.vote_average ?
                      <div className='p-3 bg-color text-light position-absolute top-0 end-0'>
                        {item.vote_average?.toFixed(1)}
                      </div> : ""}
                  </div>
                  <h5 className='text-light text-center mt-3'>{item.name}</h5>
                </div>
              ))}

              {cartoon.map((item, index) => (
                item.image && item.image.trim() !== "" ? (
                  <div className='p-3 col-sm-6 col-md-4 col-xl-3' key={index}>
                    <div className="main-hover position-relative">
                      <img
                        src={item.image}
                        className='w-100 h-75 rounded-3'
                      />
                      <div className="bg-color-img rounded-3"
                        onClick={() => navigate(`/cartoondetials/${item.id}`)}
                        style={{ cursor: "pointer" }}>
                        <div className="content overflow-hidden h-50 p-2">
                          <h4 className="text-light text-center">{item.title}</h4>
                        </div>
                      </div>
                      {item.vote_average ?
                        <div className='p-3 bg-color text-light position-absolute top-0 end-0'>
                          {item.vote_average?.toFixed(1)}
                        </div> : ""}
                    </div>
                    <h5 className='text-light text-center mt-3'>{item.title}</h5>
                  </div>
                ) : null
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  </>
}
