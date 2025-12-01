import React, { useMemo } from 'react'
import { userData } from '../Context/UserContext'
import { useEffect , useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const {currentUser , setCurrentUser} = userData();
    const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  useEffect(()=> {
     if(!currentUser){
       const storedUser = JSON.parse(localStorage.getItem("currentUser"));
       if(storedUser){
        setCurrentUser(storedUser)
       }else{
        navigate('/')
    
       }
     }
  } , [setCurrentUser , navigate ,currentUser ]);

  useEffect(()=> {

    const fetchPosts = async ()=> {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
        setPosts(data.slice(0 , 10))
      } catch (error) {
        console.log("Error fetching posts:", error);
        
      }
    }
       fetchPosts();
  } , [])

     const filterdPosts = useMemo(()=> {
      return posts.filter((p)=> p.title.length > 30)
     } , [posts])

  

  return (
    <div className='container py-4'>
      <div className='d-flex justify-content-between align-items-center mb-4'>
       <h3 className='text-primary'>
        welcome, {currentUser ? currentUser.username : "user"}
       </h3>
      </div>


    {/* Posts section */}
    <h4 className="text-secondary mb-3">Latest Posts</h4>
    <div className="row gy-4">
     {filterdPosts.length > 0 ? (
       filterdPosts.map((p)=> (
        <div className="col-md-6 col-lg-4" key={p.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className='card-title text-primary'>
                  {p.title.slice(0 , 40)}...
                </h5>
                 <p className="card-text text-muted">{p.body.slice(0, 100)}...</p>
              </div>

            </div>
        </div>
       ))

     ): (
      <p className='text-muted text-center'>Loading posts...</p>
       

     )}

    </div>

    </div>
  )
}
