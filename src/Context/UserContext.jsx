import { useContext , createContext , useEffect, useState } from "react";
export const UserContext = createContext();
 export function UserProvider({children}) {

const [currentUser , setCurrentUser]  = useState(null);

useEffect(()=> {

    const storedUser = JSON.parse(localStorage.getItem("currentUser"))
    if(storedUser){
        setCurrentUser(storedUser)
    }
} ,[] )
useEffect(()=> {

    if(currentUser){
        localStorage.setItem("currentUser" , JSON.stringify(currentUser))
    }else{
        localStorage.removeItem("currentUser")
    }
} , [currentUser])



    return (
        <UserContext.Provider value={{currentUser , setCurrentUser}}>
         {children}
        </UserContext.Provider>
    )
    
}
export  function userData(){
    return useContext(UserContext)
} 