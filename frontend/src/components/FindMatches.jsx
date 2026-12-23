import { memo, useEffect, useState } from 'react';
import styles from "../style/userPage.module.css"
import axios from "axios"
import Navbar from './Navbar';

const FindMatches = () => {


    return (
        <>
        <Navbar/>
            <h1>userpage</h1>

        </>
    );
};

export default memo(FindMatches);