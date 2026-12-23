import styles from "../style/registerPage.module.css"
import { memo } from 'react';
import Footer from "./Footer"
import Navbar from "./Navbar";
import { Link } from "react-router";
import logoImg from "../assets/logo.png"

const RegisterPage = () => {
  return (
    <div>
      <Navbar />
      <div className={styles.registerContainer}>
        <div className={styles.registerBox}>
          <div className={styles.registerImgArea}>
            <div className={styles.logoBox}>
              <img src={logoImg} alt="logo" />
              <h1>RishTowa</h1>
              <h3>Find Your Perfect Life Partner</h3>
              <p>Trust by millions, Rishtowa helps your build a happy future together</p>
            </div>
          </div>
          <div className={styles.registerDetailsArea}>
            <div className={styles.contentAria}>
              <h1>Create Your Account</h1>
              <p>Join Rishtowa and take the first step towards your dream relationship</p>
            </div>

            <div>
              <label htmlFor="name">Full Name</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-user"></i><input type="text" placeholder="Enter your full name" id="name" /></div>
            </div>

            <div>
              <label htmlFor="email">Email Address</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-envelope"></i><input type="text" placeholder="Enter your email address" id="name" /></div>
            </div>

            <div>
              <label htmlFor="number">Phone Number</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-phone"></i><input type="text" placeholder="Enter your phone number" id="number" /></div>
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-lock"></i><input type="password" placeholder="Create password" id="password" /></div>
            </div>

            <div>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-lock"></i><input type="password" placeholder="Confirm your password" id="confirmPassword" /></div>
            </div>

            <div>
              <label htmlFor="dob">Date of Birth</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-calendar"></i><input type="date" placeholder="Confirm your password" style={{ cursor: "pointer" }} id="dob" /></div>
            </div>

            <div>
              <label htmlFor="location">Location</label>
              <div className={styles.nameArea}> <i class="fa-solid fa-location-dot"></i><input type="text" placeholder="Enter your city or state" id="location" /></div>
            </div>

            <button>Register</button>

            <p>Already have an account? <Link style={{ color: "#A60321" }} to="/login">Login</Link></p>



          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default memo(RegisterPage);