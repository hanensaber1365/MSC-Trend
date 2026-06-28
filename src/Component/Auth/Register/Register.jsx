import React from 'react'
import hand from "../../../assets/image/LogoMakr-61hlof.png"
import imga1 from "../../../assets/image/LogoMakr-1md3yo.png"
import { useFormik } from 'formik'
import * as Yup from "yup";
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import toast from 'react-hot-toast';

export default function Register() {
    let navigate=useNavigate()
  
  {/*Api Sign Up */}
  async function ApiSignUp(values) {
    let {data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp`,values)
    console.log(data)
    toast.success("You have successfully registered.",{position:'top-right'})
navigate("/")
  }
  {/*Yup or invalidation */}
  let validationSchema=Yup.object({
    name:Yup.string().matches(/^[A-Z][a-z]{2,15}\s[A-Z][a-z]{2,15}$/,"The name consists of two parts, and the first letter of each part is capitalized.").required("Name is require"),
    email:Yup.string().email("Invalid Email Address").required("Email is required"),
    password:Yup.string().matches(/^[A-Z][a-z0-9]{5,8}$/,"Password should start by capital letter and any letters or numbers ").required("Password is required"),
    age:Yup.number().min(12, "Age must be at least 12").required("Age is required"),
    phone:Yup.string().matches(/^01[1205][0-9]{8}$/,"Enter a valid 11-digit Egyptian phone number (010, 011, 012, 015).")
  })
   {/*Formik */}
    let formik=useFormik({
  initialValues:{
  name:"",
   email:"",
    password:"",
    age:"",
    phone:""

  },
  validationSchema:validationSchema,
  onSubmit:(values)=>ApiSignUp(values)
    })
  return<>
  <div className="w-100  py-5">
      <div className="container text-center py-5">
        <div className="row align-items-center justify-content-center text-center overflow-hidden ">
          <div className="col-md-4 hand">
            <div>
            <img src={hand} className='img-fluid py-5' alt="" />
            </div>
          </div>
          <div className="col-md-8 ">
            <div className="main-title">
              <div className="d-flex align-items-center justify-content-center ">
                          <h3 className='text-light text-center h1 '><span className='text-main-color'>Welcome</span> to </h3>
                          <img src={imga1} className='ms-sm-2  ' alt="" />
                          </div>
              <p className='text-light text-center'>Discover trending movies, series, and cartoons all in one place! 🍿</p>
            </div>
            <div className="form-login py-3">
              <form onSubmit={formik.handleSubmit}>
                <div className="item-form">
                  <input type="text" value={formik.values.name} onChange={formik.handleChange} placeholder='Enter Your Name' name='name' className='form-control form-control-lg px-3 p-2 mt-3  bg-success-subtle border border-success  rounded-pill' />
                  {formik.errors.name&&formik.touched.name?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.name}</div>:""}
                </div>
                <div className="item-form">
                  <input type="email" value={formik.values.email} onChange={formik.handleChange} placeholder='Enter Your Email' name='email' className='form-control form-control-lg px-3 mt-3  p-2 bg-success-subtle border border-success  rounded-pill' />
                {formik.errors.email&&formik.touched.email?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.email}</div>:""}
                </div>
                <div className="item-form">
                  <input type="password" value={formik.values.password} onChange={formik.handleChange} placeholder='Enter Your Password' name='password' className='form-control form-control-lg px-3 mt-3 p-2 bg-success-subtle border border-success  rounded-pill' />
                {formik.errors.password&&formik.touched.password?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.password}</div>:""}
                </div>
                <div className="item-form">
                  <input type="number" value={formik.values.age} onChange={formik.handleChange} placeholder='Enter Your Age' name='age' className='form-control form-control-lg px-3 mt-3 p-2 bg-success-subtle border border-success  rounded-pill' />
                {formik.errors.age&&formik.touched.age?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.age}</div>:""}
                </div>
                <div className="item-form">
                  <input type="text" value={formik.values.phone} onChange={formik.handleChange} placeholder='Enter Your Phone' name='phone' className='form-control form-control-lg px-3 mt-3 p-2 bg-success-subtle border border-success  rounded-pill' />
                {formik.errors.phone&&formik.touched.phone?<div className='alert alert-danger rounded-pill mt-3'>{formik.errors.phone}</div>:""}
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
