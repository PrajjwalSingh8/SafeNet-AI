import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaPlay,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import heroImage from "../assets/hero.png";
import "../styles/hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Left Side */}
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-badge">
          🚀 Trusted by 25,000+ Users Worldwide
        </div>

        <h1 className="hero-title">
          Protect Yourself From
          <br />
          <span>Cyber Threats</span>
        </h1>

        <p className="hero-desc">
          SafeNet AI is an AI-powered cybersecurity platform that detects scam
          messages, phishing websites, malicious emails and online fraud in
          real time.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() =>
              document
                .getElementById("aicenter")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <FaShieldAlt />
            Start Free Scan
          </button>

          <button
            className="secondary-btn"
            onClick={() => (window.location.href = "/demo")}
          >
            <FaPlay />
            Watch Demo
          </button>
        </div>

        <div className="hero-features">
          <div>✔ AI Powered</div>
          <div>✔ 98% Detection Accuracy</div>
          <div>✔ 24/7 Protection</div>
          <div>✔ 1M+ Threats Scanned</div>
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="status-card top-card">
          <FaCheckCircle />
          <div>
            <h4>System Secure</h4>
            <p>All Services Online</p>
          </div>
        </div>

        <img
          src={heroImage}
          alt="SafeNet AI"
          className="hero-image"
        />

        <div className="status-card bottom-card">
          <FaLock />
          <div>
            <h4>98% Detection</h4>
            <p>AI Protection Active</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;