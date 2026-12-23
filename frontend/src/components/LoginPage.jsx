import styles from "../style/login.module.css"
import { memo } from 'react';
import Footer from "./Footer"
import Navbar from "./Navbar";
import { Link } from "react-router";
import logoImg from "../assets/logo.png"

const LoginPage = () => {
  return (
    <div>
      <Navbar />
      <div className={styles.loginContainer}>
        <div className={styles.loginBox}>
          <div className={styles.loginImgArea}>
            <div className={styles.logoBox}>
              <img src={logoImg} alt="logo" />
              <h1>RishTowa</h1>
              <h3>Find Your Perfect Life Partner</h3>
              <p>Trust by millions, Rishtowa helps your build a happy future together</p>
            </div>
          </div>
          <div className={styles.loginDetailsArea}>
            <div className={styles.contentAria}>
              <h1>Welcome Back</h1>
              <p>Log in to your Rishtowa account</p>
            </div>

            <div>
              <div className={styles.nameArea}> <i class="fa-solid fa-envelope"></i><input type="text" placeholder="Enter address or mobile number"/></div>
            </div>

            <div>
              
              <div className={styles.nameArea}> <i class="fa-solid fa-lock"></i><input type="password" placeholder="Password" id="name" /></div>
            </div>


            <button>login</button>

            <p>Don't have an account? <Link style={{ color: "#A60321" }} to="/register">Sign Up</Link></p>



          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default memo(LoginPage);