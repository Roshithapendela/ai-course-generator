"use client"

import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { UserDetailContext } from '@/context/UserDatailContext';
const Provider = ({ children }: { children: React.ReactNode }) => {
    const [userDetail , setUserDetail] = useState(null)
    useEffect(() => {
        CreateNewUser();
    }, []);

    const CreateNewUser=async ()=>{
        //API call 
        const result=await axios.post("/api/user",{});
        console.log(result.data);
    }
  return (
    <div>
    <UserDetailContext.Provider value={{userDetail , setUserDetail}}>
        {children}
    </UserDetailContext.Provider>
    </div>
  )
}

export default Provider
