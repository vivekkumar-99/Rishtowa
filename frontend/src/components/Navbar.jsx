import { memo } from 'react';
import logoImg from "../assets/logo.png"
import styles from "../style/navbar.module.css"
import { Link, NavLink } from 'react-router';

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
          <NavLink className={({isActive}) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } to="/"><i class="fa-solid fa-house"></i> Home</NavLink>
          <NavLink className={({isActive}) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } to="/find-matches"> <i class="fa-solid fa-magnifying-glass"></i> Find Matches</NavLink>
          <NavLink className={({isActive}) => isActive ? `${styles.navLink} ${styles.active}`: styles.navLink } to="/about"><i class="fa-solid fa-heart"></i> About Us</NavLink>
          <NavLink className={({isActive}) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink } to="/contact"> <i class="fa-solid fa-headset"></i> Contact Us</NavLink>
        </div>

        <div className={styles.loginBox}>
          <NavLink to="/register"><button className={styles.registerBtn}>Registration</button></NavLink>
          <NavLink to="/login"><button className={styles.loginBtn}>Login</button></NavLink>
        </div>
      </div>

      {/*  navbar end */}

    </div>
  );
};

export default memo(Navbar);