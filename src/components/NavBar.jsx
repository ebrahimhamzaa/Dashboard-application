import React from "react";
import { Link , useNavigate } from "react-router-dom";
import { userData } from "../Context/UserContext";

export default function NavBar() {
  const {currentUser , setCurrentUser} = userData();
  const navigate = useNavigate();

   //handleLogout
     function handleLogout() {
      localStorage.removeItem("currentUser");
      setCurrentUser(null)
      navigate("/")
      
     }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          User Dashboard
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto">
           {currentUser ? (
            <>
             <li className="nav-item">
              <Link className="nav-link active" to="/dashboard">
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
            <Link to='/' >
              <button className="btn btn-danger  text-white " onClick={handleLogout}>
                Logout
              </button>
            </Link>
            </li>

            <li className="nav-item d-flex align-items-center ms-2">
              <span className="text-white small fw-semibold">
                {currentUser.username}
              </span>
            </li>
            
            
            </>
            ):(
           <>
            <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Login
                  </Link>
                </li>
                 <li className="nav-item">
                  <Link className="nav-link" to="/signup">
                    Sign Up
                  </Link>
                </li>
           
           </>)}
          </ul>
        </div>
      </div>
    </nav>
  );
}
