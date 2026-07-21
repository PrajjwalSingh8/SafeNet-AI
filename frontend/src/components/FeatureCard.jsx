import { motion } from "framer-motion";

function FeatureCard({ icon, title, description }) {
  const handleExplore = () => {
    let message = "";

    if (title === "Scam Detector") {
      message = `🛡️ SCAM DETECTOR

✅ AI Analysis Completed

Risk Score : 96%

Prediction :
⚠️ Scam Detected

Reason:
• Urgent payment request
• Suspicious phone number
• Fake Government Claim

Recommendation:
Do not share OTP or bank details.`;
    }

    else if (title === "Phishing Detector") {
      message = `🌐 PHISHING DETECTOR

URL Analysis Completed

Prediction:
⚠️ Phishing Website

Confidence:
98%

Detected Issues:
✔ Fake Domain
✔ Missing SSL
✔ Suspicious Redirect`;
    }

    else if (title === "Currency Scanner") {
      message = `💵 CURRENCY SCANNER

₹500 Note

Prediction:
✅ Genuine Note

Confidence:
99.2%

Verified:
✔ Watermark
✔ Security Thread
✔ RBI Pattern`;
    }

    else if (title === "AI Assistant") {
      message = `🤖 SafeNet AI Assistant

Hello!

I can help you with:

• Scam Detection
• Phishing Detection
• Currency Verification
• Cyber Security Tips`;
    }

    alert(message);
  };

  return (
    <motion.div
      whileHover={{
        y: -12,
        scale: 1.04,
      }}
      transition={{ duration: 0.3 }}
      className="feature-card"
    >
      <div className="feature-icon">
        {icon}
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      <button
        className="feature-btn"
        onClick={handleExplore}
      >
        Explore →
      </button>
    </motion.div>
  );
}

export default FeatureCard;