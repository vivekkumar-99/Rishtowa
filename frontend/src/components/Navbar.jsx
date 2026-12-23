import { memo } from 'react';
import logoImg from "../assets/logo.png"
import styles from "../style/navbar.module.css"
import { Link } from 'react-router';

const Navbar = () => {
  return (
    <div>
      {/* navbar start */}

      <div className={styles.navbar}>
        <div className={styles.logoBox}>
          <img src={logoImg} alt="logoImg" />
          <h1>Rish<span style={{ color: "#EB7D00" }}>T</span>owa</h1>
        </div>
        <div className="linkBox">
          <Link className={styles.navLink} to="/">Home</Link>
          <Link className={styles.navLink} to="/find-matches">Find Matches</Link>
          <Link className={styles.navLink} to="/about">About Us</Link>
          <Link className={styles.navLink} to="/contact">Contact Us</Link>
        </div>

        <div className={styles.loginBox}>
          <Link to="/register"><button className={styles.registerBtn}>Registration</button></Link>
          <Link to="/login"><button className={styles.loginBtn}>Login</button></Link>
        </div>
      </div>

      {/*  navbar end */}

    </div>
  );
};

export default memo(Navbar);