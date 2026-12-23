import styles from "../style/homePage.module.css"
import { Link } from "react-router"
import Navbar from "./Navbar"
import bannerImage from "../assets/banner.png"
import cuppleImg1 from "../assets/cupple_img1.jpg"
import cuppleImg2 from "../assets/cupple_img2.jpg"
import Footer from "./Footer"

const HomePage = () => {

    return (
        <>

            <Navbar />

            {/* banner section start  */}

            <div className={styles.bannerBox}>

                <img src={bannerImage} alt="banner-image" />

                <div className={styles.bannerContent}>

                    <h1>Rish<span style={{ color: "#A60321" }}>T</span>owa</h1>
                    <h2>Where Two Hearts Find Their Forever.
                    </h2>
                    <p>Discover meaningful connections and find someone who makes your journey of life beautiful.</p>
                    <p style={{ fontFamily: "cursive" }} >Your Perfect Match Is Just a Step Away</p>
                    <Link to="/register"><button>Register</button></Link>

                </div>

            </div>

            {/* banner section end  */}

            {/* how rishowa work section  */}

            <div className={styles.howRistowaWorks}>

                <h1>How Rishtowa Works</h1>
                <p className={styles.stepTitle}>Your Journey to Forever in 4 Simple Steps</p>

                <div className={styles.stepContainer}>
                    <div className={styles.stepSections}>
                        <i className="fa-solid fa-user-plus"></i>
                        <h3>Create Your Profile</h3>
                        <p>Sign up and share a little about yourself, your interests, and what you're looking for.</p>
                    </div>
                    <div className={styles.stepSections}>
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <h3>Discover Your Matches</h3>
                        <p>Explore profiles and find people who match your preferences and expectations.</p>
                    </div>
                    <div className={styles.stepSections}>
                        <i class="fa-solid fa-phone"></i>
                        <h3>Begin Your Story</h3>
                        <p>Take the first step towards building a beautiful relationship.</p>
                    </div>
                    <div className={styles.stepSections}>
                        <i class="fa-solid fa-ring"></i>
                        <h3>Get Married</h3>
                        <p>If you like the biodata and conversation do you own enquiry then get married </p>
                    </div>
                </div>
            </div>

            {/* why choose Rishtowa  */}

            <div className={styles.whyChooseUsContainer}>
                <h1>Why Choose Rishtowa?</h1>
                <p className={styles.whyStepTitle}>At Rishtowa, we believe finding your life partner should be simple</p>

                <div className={styles.whyStepContainer}>
                    <div className={styles.whyStepSections}>
                        <i class="fa-solid fa-user-check"></i>
                        <h3>Verified Profiles</h3>
                        <p>Connect with genuine profiles.</p>
                    </div>
                    <div className={styles.whyStepSections}>
                        <i class="fa-solid fa-children"></i>
                        <h3>Smart Matching</h3>
                        <p>Discover compatible life partners.</p>
                    </div>
                    <div className={styles.whyStepSections}>
                        <i class="fa-solid fa-shield-halved"></i>
                        <h3>Privacy & Security</h3>
                        <p>Your personal information matters.</p>
                    </div>

                </div>
            </div>

            {/* welcome sections  */}

            <div className={styles.welcomeSectionContainer}>
                <div className={styles.welcomeContainer}>
                    <div className={styles.welcomeImageSection}>
                        <img className={styles.cuppleImg1} src={cuppleImg1} alt="cuppleImg" />
                        <img className={styles.cuppleImg2} src={cuppleImg2} alt="cuppleImg" />
                    </div>
                    <div className={styles.welcomeContentSection}>
                        <h1>WELCOME TO RISHTOWA<i class="fa-solid fa-heart"></i></h1>
                        <p>Finding your life partner is one of life's most special journeys. At Rishtowa, we bring hearts together, helping you discover someone who shares your dreams, values, and vision for the future.</p>

                        <div className={styles.welcomeSectionLine}></div>

                        <p>Do you have questions about our services, membership, or finding your perfect match? We'd love to hear from you. Send us your enquiry, and our team will get back to you as soon as possible.</p>

                        <div className={styles.welcomeEnquirySection}>
                            <div className={styles.welcomeEnquirybox}>
                                <div className={styles.welcomeEnquiryIcon}>
                                    <i class="fa-solid fa-square-phone"></i>
                                </div>
                                <div className={styles.welcomeEnquiryContent}>
                                    <p>Enquiry</p>
                                    <h4>+91 1800-12-135</h4>
                                </div>
                            </div>

                            <div className={styles.welcomeEnquirybox}>
                                <div className={styles.welcomeEnquiryIcon}>
                                    <i class="fa-solid fa-envelope"></i>
                                </div>
                                <div className={styles.welcomeEnquiryContent}>
                                    <p>Get Support</p>
                                    <h4>info@example.com</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.totalUserSection}>
                    <div className={styles.totalUserBox}>
                        <i class="fa-solid fa-restroom"></i>
                        <p>Total Male & Female Biodata</p>
                        <h3>1,759</h3>
                    </div>
                    <div className={styles.totalUserBox}>
                        <i class="fa-solid fa-person"></i>
                        <p>Total Male Biodata</p>
                        <h3>1,092</h3>
                    </div>
                    <div className={styles.totalUserBox}>
                        <i class="fa-solid fa-person-dress"></i>
                        <p>Total Female Biodata</p>
                        <h3>667</h3>
                    </div>
                    <div className={styles.totalUserBox}>
                        <i class="fa-solid fa-ring"></i>
                        <p>Total Successful Marriages</p>
                        <h3>400+</h3>
                    </div>
                </div>
            </div>

            <Footer />



        </>
    )
}

export default HomePage