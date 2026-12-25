import styles from "../style/registerPage.module.css"
import { memo, useState } from 'react';
import Footer from "./Footer"
import Navbar from "./Navbar";
import { Link } from "react-router";
import logoImg from "../assets/logo.png"
import axios from "axios"

// store vlaue in states 
const RegisterPage = () => {
  const [value, setValue] = useState(
    {
      fullName: "",
      gender: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      religion: "",
      DOB: "",
      age: "",
      education: "",
      caste: "",
      location: ""
    }
  )

  // handle input values 

  const handleInput = (e) => {
    const { name, value } = e.target;
    setValue((pre) => (
      {
        ...pre, [name]: value
      }
    ))
  }

  // handle save data function 

  const submitFunction = async (e) => {
    e.preventDefault()
    try {
      if (value.password !== value.confirmPassword) {
        console.log("password is not match");
      } else {
        await axios.post("http://localhost:4700/api/users/create", value);
      }

    } catch (error) {
      console.log(error)
    }
  }


  return (
    <div>
      <Navbar />
      <div className={styles.registerContainer}>
        <div className={styles.registerBox}>

          <div className={styles.contentAria}>
            <h1>Create Your Account</h1>
            <p>Join Rishtowa and take the first step towards your dream relationship</p>
          </div>

          <div >
            <form onSubmit={submitFunction} className={styles.inputSection} >
              <div className={styles.inputBox}>
                <label htmlFor="name">Full Name</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-user"></i><input name="fullName" onChange={handleInput} type="text" placeholder="Enter your full name" id="name" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="gender">Gender</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-venus-mars"></i>
                  <select id="gender" name="gender" onChange={handleInput}>
                    <option value="male" name={null}>Select Gender</option>
                    <option value="male" name="male">Male</option>
                    <option value="female" name="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="email">Email Address</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-envelope"></i><input name="email" onChange={handleInput} type="text" placeholder="Enter your email address" id="name" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="age">Age</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-person-cane"></i><input name="age" onChange={handleInput} type="text" placeholder="Enter your age" id="age" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="number">Phone Number</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-phone"></i><input name="phone" onChange={handleInput} type="text" placeholder="Enter your phone number" id="number" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="education">Education Details</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-user-graduate"></i><input name="education" onChange={handleInput} type="text" placeholder="Fill Your Education" id="education" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="password">Password</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-lock"></i><input name="password" onChange={handleInput} type="password" placeholder="Create password" id="password" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-lock"></i><input name="confirmPassword" onChange={handleInput} type="password" placeholder="Confirm your password" id="confirmPassword" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="dob">Date of Birth</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-calendar"></i><input name="DOB" onChange={handleInput} type="date" placeholder="Confirm your password" style={{ cursor: "pointer" }} id="dob" /></div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="religion">Religion</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-scroll-torah"></i>
                  <input name="religion" onChange={handleInput} type="text" placeholder="Enter Your Religion" id="religion" />
                </div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="caste">Caste</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-check-to-slot"></i>
                  <select id="caste" name="caste" onChange={handleInput}>
                    <option value="general" name={null}>Select Caste</option>
                    <option value="SC" name="sc">SC</option>
                    <option value="OBC" name="obc">OBC</option>
                    <option value="ST" name="st">ST</option>
                  </select>
                </div>
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="location">Location</label>
                <div className={styles.nameArea}> <i class="fa-solid fa-location-dot"></i><input name="location" onChange={handleInput} type="text" placeholder="Enter your city or state" id="location" /></div>
              </div>
              <button type="submit">Register</button>
            </form>
            <p>Already have an account? <Link style={{ color: "#A60321" }} to="/login">Login</Link></p>

          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default memo(RegisterPage);





// const res = await fetch("http://localhost:4700/api/users/create", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify(value)
// })