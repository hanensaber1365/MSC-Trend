import React from 'react'
import logo from '../../assets/image/LogoMakr-1md3yo.png'
import { Link, useNavigate } from 'react-router-dom'
import { faBars } from "@fortawesome/free-solid-svg-icons";
import {faMagnifyingGlass} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Navbar({tokenDecoded,setTokenDecoded}) {
  let navigate=useNavigate();
  {/*Function logout */}
  function logoutFun() {
    localStorage.removeItem("token")
    setTokenDecoded(null)
    navigate("/")
  }
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-color pt-3  ">
        <div className="container bg-card text-center border border-success-subtle rounded-pill p-3 shadow-lg">
          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="Logo" />
          </Link>
          {tokenDecoded?<li className="nav-item ms-auto list-unstyled text-center">
                  <Link className="nav-link d-block d-lg-none" to="search"><FontAwesomeIcon icon={faMagnifyingGlass}/></Link>
                </li>:""}
          {/* Button Offcanvas */}
          <button className="navbar-toggler text-light border border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
            <FontAwesomeIcon icon={faBars}/>
          </button>
          {/* Offcanvas  */}
          <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasNavbar"  aria-labelledby="offcanvasNavbarLabel">
            <div className="offcanvas-header">
              <Link className="navbar-brand d-lg-none" to="/">
                <img src={logo} alt="Logo" />
              </Link>
              <button type="button" className="btn-close btn-close-white text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              {/* Logo */}
              {/* Pages list */}
              {tokenDecoded?<ul className="navbar-nav ms-auto text-center mb-2 mb-lg-0">
                <li className="nav-item mx-3 ms-xl-5 text-center">
                  <Link className="nav-link" to="home">Home</Link>
                </li>
                <li className="nav-item mx-3 text-center">
                  <Link className="nav-link" to="movie">Movie</Link>
                </li>
                <li className="nav-item mx-3 text-center">
                  <Link className="nav-link" to="series">Series</Link>
                </li>
                <li className="nav-item mx-3 text-center">
                  <Link className="nav-link" to="cartoon">Cartoon</Link>
                </li>
                <li className="nav-item mx-3 text-center">
                  <Link className="nav-link d-lg-block d-none" to="search"><FontAwesomeIcon icon={faMagnifyingGlass}/></Link>
                </li>
              </ul>:""}
              {/* Auth list */}
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                {tokenDecoded?<li className="nav-item text-center">
                  <Link className="nav-link" to="" onClick={logoutFun}>Logout</Link>
                </li>:<>
                <li className="nav-item text-center">
                  <Link className="nav-link" to="">Login</Link>
                </li>
                <li className="nav-item text-center">
                  <Link className="nav-link" to="register">Register</Link>
                </li>
                </>}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
