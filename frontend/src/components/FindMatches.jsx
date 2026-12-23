import { memo, useEffect, useState } from 'react';
import styles from "../style/userPage.module.css"
import axios from "axios"

const FindMatches = () => {

    const [userData, setUserData] = useState([])

       const getAllData = async () => {
        try {
              const response = await axios.get("http://localhost:4700/api/users")
              const data = await response.data
              setUserData(data)
        } catch (error) {
           console.log(error)
        }
       }

       useEffect(() => {
        getAllData()
       },[])

  return (

   <>
   <h1>userpage</h1>

   {
    userData.map((data, index) => (
        <div key={index._id}>
            <h1>{data.fullName}</h1>
            <p>{data.age}</p>
            <p>{data.email}</p>
            <p>{data.location}</p>
            <p>{data.DOB}</p>
        </div>
    ))
   }
   </>
  );
};

export default memo(FindMatches);