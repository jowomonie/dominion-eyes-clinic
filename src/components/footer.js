function Footer() {
  return (
    <footer style={{ backgroundColor: "navy", color: "white", padding: "15px", marginTop: "50px", textAlign: "center" }}>
      <p>© {new Date().getFullYear()} Dominion Eye Clinic. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
