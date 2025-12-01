import React, { useState } from 'react'
import { Link , useNavigate } from 'react-router-dom';
import { userData } from '../Context/UserContext';

export default function LogInPage() {
  const [formData , setFormData] = useState({
    
    email: "",
    password: ""
  })
  const {setCurrentUser} = userData();
const navigate = useNavigate()
  const [errors , setErrors] = useState({})
  const [success , setSuccess] = useState(false)
  //handleChange
  
  function handleChange(e) {
    const {name , value} = e.target;
    setFormData((prev)=>({...prev , [name]: value}) )

  }
  //validateForm
  const validateForm = ()=> {
   const newErrors = {};
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if(!emailRegex.test(formData.email) ){
    newErrors.email = "Invalid email format";
   }

   if(!formData.password.trim()){
    newErrors.password = "Password is required"
   }else if(formData.password.length < 6){
    newErrors.password = "Password must be at least 6 characters";
   }
   setErrors(newErrors)
   return Object.keys(newErrors).length == 0;
  }

  //handleSubmit
  function handleSubmit(e) {
    e.preventDefault();
    if(!validateForm()) return;
    const storedUsers  = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = storedUsers.find((user)=> 
      user.email === formData.email && user.password === formData.password
    
    )
    if(!foundUser){
      setErrors({ general: "Email or password is incorrect or SignUp" });
      return;
    }
     setCurrentUser(foundUser)
      setSuccess(true);
     
      setErrors({})
        setTimeout(() => navigate("/dashboard"), 1500);
    
  }
  return (
    <div className='d-flex align-items-center justify-content-center vh-100 bg-light'>
      <div className="card p-4 shadow-sm" style={{width: "400px"}}>
        <h3 className='text-center text-primary mb-3 fw-bold'>LogIn</h3>
         {errors.general && (
          <div className="alert alert-danger py-2 text-center">
            {errors.general}
          </div>
        )}
        {success &&(
          <div className='text-center py-2 alert alert-success '>  Login successful! Redirecting...</div>
        ) }
        <form onSubmit={handleSubmit}>
          {/* {email} */}
          <div className='mb-3'>
            <label className='form-label'>Email</label>
            <input type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            onChange={handleChange}
            name = "email"
            value={formData.email}
            />
            {errors.email && (
              <div className='invalid-feedback'>{errors.email}</div>
            )}
          </div>
          {/* pass */}
          <div className='mb-3'>
            <label className='form-label'>Password</label>
            <input type="password"
            className= {`form-control ${errors.password ? "is-invalid": ""}`}
            onChange={handleChange}
            name = "password"
            value={formData.password}
            />
            {errors.password && (
              <div className='invalid-feedback'>{errors.password}</div>
            )}
          </div>
          <button type='submit' className='btn btn-primary w-100 fw-semibold' >Login</button>


        </form>

      </div>

    </div>
  )
}
