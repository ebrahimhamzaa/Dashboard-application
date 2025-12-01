
import React, { useState } from 'react'
import { Link , useNavigate } from 'react-router-dom';

export default function SignupPage() {
    const navigate = useNavigate();
  const [formData , setFormData] = useState({
    username: "",
    email : "",
    password: "",
  })
const [errors, setErrors] = useState({});
const [success , setSuccess] = useState(false)

//handleChange
function handleChange(e) {
  const {value , name} = e.target;
  setFormData({...formData , [name]: value})
  
}
//validateForm 
const validateForm  = ()=> {
   const newErrors = {};
   if(!formData.username.trim()){
    newErrors.username =  "Username is required";
   }
   const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if(!emailRegex.test(formData.email)){
       newErrors.email = "Invalid email format";
   }
   
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
   setErrors(newErrors)
   return Object.keys(newErrors).length === 0

}


//handleSubmit
function handleSubmit(e) {
  e.preventDefault();
  if(!validateForm()) return;
  const existingUsers  = JSON.parse(localStorage.getItem("users")) || [];
   const emailExist = existingUsers.some((user)=> user.email == formData.email);
   if(emailExist){
    setErrors({email: "Email already exists"})
    return;
   }
   const updatedUsers  = [...existingUsers , formData];
   localStorage.setItem("users" , JSON.stringify(updatedUsers))
   setSuccess(true)

  setTimeout(()=> {navigate('/')} , 2000)
  
}

  return (
    <div className='d-flex justify-content-center align-items-center vh-100 bg-light'>
     <div className="card p-4 shadow-sm" style={{width: "400px"}}>
        <h3 className="text-center text-primary mb-3 fw-bold">
          Create Account
        </h3>
        <form onSubmit={handleSubmit}>
           {/* Username */}
         <div className='mb-3'>
           <label className='form-label fw-semibold'>Username</label>
           <input type="text" 
           placeholder='Enter your name'
           name = "username"
           className= {`form-control ${errors.username ? "is-invalid": ""}`}
           value={formData.username}
           onChange={(e)=> handleChange(e)}
           />
           {errors.username && (
            <div className='invalid-feedback'>{errors.username}</div>
           )}
         </div>
               {/* email */}
         <div className='mb-3'>
           <label className='form-label fw-semibold'>email</label>
           <input type="email" 
           placeholder='Enter your email'
           name = "email"
           className={`form-control ${errors.email ? "is-invalid": ""}`}
           value={formData.email}
           onChange={(e)=> handleChange(e)}
           />
           {errors.email && (
            <div className='invalid-feedback'>{errors.email}</div>
           )}
         </div>
         {/* {password} */}
         <div className='mb-3'>
          <label className='form-label fw-semibold'>password</label>
          <input type="password"
          placeholder='Enter your password'
          name='password'
          className= {`form-control ${errors.password ? "is-invalid": ""}`}
          value={formData.password}
          onChange={(e)=> handleChange(e)}
          
          />
          {errors.password && (
            <div className='invalid-feedback'>{errors.password}</div>
          )}
         </div>
           {/* زر التسجيل */}
           <button type='submit' className='btn btn-primary w-100'>Sign Up</button>
        </form>
        {success && (
          <div className='mt-3 p-2 alert alert-success text-center'>
            Account created successfully! Redirecting...
          </div>
        )}


        <p className='text-center mt-3'>
             Already have an account ?{" "}
             <Link to='/' className='text-decoration-none fw-semibold'>Login here</Link>

        </p>


     </div>

    </div>
  )
}
