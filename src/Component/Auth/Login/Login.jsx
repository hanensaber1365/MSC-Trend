import React from 'react'
import hand from "../../../assets/image/LogoMakr-61hlof.png"
import imga1 from "../../../assets/image/LogoMakr-1md3yo.png"
import{useFormik} from "formik"
import *as Yup from "yup"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Login({decodedToken}) {
  let navigate=useNavigate()
  {/*Api sign in */}
  async function ApiSignIn(values) {
    let {data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`,values);
    console.log(data);
    localStorage.setItem("token",data.token)
    decodedToken();
    toast.success("Welcome to Home page",{position:'top-right'})
    navigate("/home")
  }
  {/*Yup=validation */}
  let validationShema=Yup.object({
    email:Yup.string().email("Invalid Email Address").required("Email is required"),
    password:Yup.string().matches(/^[A-Z][a-z0-9]{5,8}$/,"Password should start by capital letter and any letters or numbers ").required("Password is required")
  })
  {/*Formik */}
  let formik=useFormik({
initialValues:{
email:"",
password:""
},
validationSchema:validationShema,
onSubmit:(values)=>ApiSignIn(values)
  })
  return<>
  <div className="w-100  py-5">
    <div className="container text-center py-5">
      <div className="row align-items-center justify-content-center text-center py-5 overflow-hidden">
        <div className="col-md-4 hand py-3 ">
          <div className=' '>
          <img src={hand} className='img-fluid py-5 ' alt="" />
          </div>
        </div>
        <div className="col-md-8 py-3">
          <div className="main-title">
            <div className="d-flex align-items-center justify-content-center ">
            <h3 className='text-light text-center h1'><span className='text-main-color'>Welcome</span> to </h3>
            <img src={imga1} className='ms-sm-2' alt="" />
            </div>
            <p className='text-light text-center'>Discover trending movies, series, and cartoons all in one place! 🍿</p>
          </div>
          <div className="form-login py-3">
            <form onSubmit={formik.handleSubmit}>
              <div className="item-form">
                <input type="email" placeholder='Enter Your Email' name='email' className='form-control form-control-lg px-3 p-2 bg-success-subtle border border-success  rounded-pill' value={formik.values.email} onChange={formik.handleChange} />
                {formik.errors.email&&formik.touched.email?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.email}</div>:""}
              </div>
              <div className="item-form">
                <input type="password" placeholder='Enter Your Password' name='password' className='form-control form-control-lg px-3 mt-3 p-2 bg-success-subtle border border-success  rounded-pill'value={formik.values.password} onChange={formik.handleChange} />
              {formik.errors.password&&formik.touched.password?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.password}</div>:""}
              </div>
              <div className="item-form">
                <button type="submit" className='btn btn-sub rounded-pill px-5 mt-3  py-2' >Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  </>
}
