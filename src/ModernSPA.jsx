import React from "react";
import { motion } from "framer-motion";

export default function ModernSPA() {
  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      color: "#fff",
      background: "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)",
    },
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px",
      position: "sticky",
      top: 0,
      background: "rgba(255,255,255,0.1)",
      backdropFilter: "blur(10px)",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
    },
    link: {
      color: "#fff",
      textDecoration: "none",
    },
    button: {
      padding: "10px 20px",
      border: "none",
      borderRadius: "8px",
      background: "#fff",
      color: "#000",
      cursor: "pointer",
    },
    section: {
      padding: "60px 20px",
      textAlign: "center",
    },
    grid: {
      display: "flex",
      gap: "20px",
      justifyContent: "center",
      flexWrap: "wrap",
    },
    card: {
      background: "rgba(255,255,255,0.1)",
      padding: "20px",
      borderRadius: "12px",
      width: "250px",
    },
    input: {
      padding: "10px",
      margin: "10px 0",
      width: "100%",
      borderRadius: "6px",
      border: "none",
    },
    footer: {
      textAlign: "center",
      padding: "20px",
      opacity: 0.8,
    },
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <h2>MyBrand</h2>
        <div style={styles.navLinks}>
          <a href="#home" style={styles.link}>Home</a>
          <a href="#features" style={styles.link}>Features</a>
          <a href="#about" style={styles.link}>About</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
        <button style={styles.button}>Get Started</button>
      </nav>

      {/* Hero */}
      <section id="home" style={styles.section}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Build Modern Web Experiences
        </motion.h1>
        <p>Create simple and beautiful UI using React.</p>
        <button style={styles.button}>Start Now</button>
      </section>

      {/* Features */}
      <section id="features" style={styles.section}>
        <h2>Features</h2>
        <div style={styles.grid}>
          {[
            "Fast Performance",
            "Responsive Design",
            "Simple UI",
          ].map((item, i) => (
            <div key={i} style={styles.card}>
              <h3>{item}</h3>
              <p>Clean and easy to understand design.</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" style={styles.section}>
        <h2>About</h2>
        <p>We create simple web applications using React.</p>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.section}>
        <h2>Contact</h2>
        <div style={{ maxWidth: "300px", margin: "auto" }}>
          <input style={styles.input} placeholder="Your Name" />
          <input style={styles.input} placeholder="Your Email" />
          <button style={styles.button}>Submit</button>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2026 MyBrand
      </footer>
    </div>
  );
}