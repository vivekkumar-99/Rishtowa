import styles from "../style/footer.module.css"

const Footer = () => {

    return (
        <>
        <footer className={styles.footer}>
                <div className={styles.footer_container}>

                    {/* Brand Section */}
                    <div className={styles.footer_brand}>
                        <h2>Rishtowa<span>.</span></h2>
                        <p>
                            Where hearts find their home. Discover your perfect
                            life partner and begin a beautiful journey together.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.footer_links}>
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/matches">Find Matches</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Help Section */}
                    <div className={styles.footer_links}>
                        <h3>Help & Support</h3>
                        <ul>
                            <li><a href="/faq">FAQs</a></li>
                            <li><a href="/privacy">Privacy Policy</a></li>
                            <li><a href="/terms">Terms & Conditions</a></li>
                            <li><a href="/safety">Safety Tips</a></li>
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div className={styles.footer_contact}>
                        <h3>Get In Touch</h3>
                        <p>Email: support@rishtowa.com</p>
                        <p>India | Connecting Hearts</p>

                        <div className="footer-socials">
                            <a href="https://www.instagram.com/mr_vicky_7396?dlrf=eWh1czk0MGxkbzhx" target="_blank" rel="noreferrer">Instagram</a>
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className={styles.footer_bottom}>
                    <p>
                        © {new Date().getFullYear()} Rishtowa. All rights reserved.
                    </p>
                    <p>Made with ♥ for beautiful beginnings.</p>
                </div>
            </footer>
        </>
    )
}

export default  Footer