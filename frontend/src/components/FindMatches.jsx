import { memo, useEffect, useState } from 'react';
import styles from "../style/findMatches.module.css"
import Navbar from './Navbar';
import axios from "axios"


const FindMatches = () => {

    const [userData, setUserData] = useState([])

    const getUserData = async() => {
        const response = await axios.get("http://localhost:4700/api/users")
        setUserData(response.data)
    }

    useEffect(() => {
        getUserData()
    },[])

    return (
        <>
        <Navbar/>
        {
            userData.map((val, id) => (
                <h1 key={id}>{val.fullName}</h1>
            ))
        }
        </>
    );
};

export default memo(FindMatches);