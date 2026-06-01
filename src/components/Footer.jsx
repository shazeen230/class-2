function Footer() {
  return (
    <footer style={styles.footer}>
      
      <div style={styles.top}>

        <div>
          <h4>Get to Know Us</h4>
          <p>About Us</p>
          <p>Careers</p>
          <p>Press Releases</p>
        </div>

        <div>
          <h4>Connect with Us</h4>
          <p>Facebook</p>
          <p>Twitter</p>
          <p>Instagram</p>
        </div>

        <div>
          <h4>Make Money</h4>
          <p>Sell on Amazon</p>
          <p>Affiliate Program</p>
          <p>Advertise Products</p>
        </div>

        <div>
          <h4>Let Us Help You</h4>
          <p>Your Account</p>
          <p>Returns Centre</p>
          <p>Help</p>
        </div>

      </div>

      <div style={styles.bottom}>
        <p>© 2026 Amazon Clone - React Project</p>
      </div>

    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#232F3E",
    color: "white",
    marginTop: "40px",
    fontFamily: "Arial",
  },

  top: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    padding: "40px 20px",
  },

  column: {
    minWidth: "180px",
    margin: "10px",
  },

  bottom: {
    textAlign: "center",
    padding: "15px",
    backgroundColor: "#131A22",
    fontSize: "14px",
  },
};

export default Footer;