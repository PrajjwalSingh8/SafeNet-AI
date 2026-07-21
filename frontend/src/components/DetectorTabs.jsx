import AIChat from "./AIChat";
import { useState } from "react";
import ScamDetector from "./ScamDetector";
import UrlDetector from "./UrlDetector";
import EmailDetector from "./EmailDetector";

function DetectorTabs() {
  const [active, setActive] = useState("scam");

  const buttonStyle = (tab) => ({
    padding: "16px 30px",
    margin: "10px",
    borderRadius: "16px",
    border:
      active === tab
        ? "2px solid #3b82f6"
        : "1px solid rgba(255,255,255,.15)",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "700",
    transition: "all .35s ease",
    background:
      active === tab
        ? "linear-gradient(135deg,#2563eb,#3b82f6)"
        : "rgba(255,255,255,.05)",
    color: "white",
    backdropFilter: "blur(12px)",
    boxShadow:
      active === tab
        ? "0 0 25px rgba(59,130,246,.45)"
        : "none",
  });

  return (
    <>
      <section
        style={{
          background: "#0f172a",
          padding: "60px 0",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "white",
            fontSize: "42px",
            marginBottom: "15px",
          }}
        >
          🛡 AI Security Center
        </h2>

        <p
          style={{
            color: "#cbd5e1",
            marginBottom: "35px",
            fontSize: "18px",
          }}
        >
          Choose any AI-powered security tool below.
        </p>

        <button
          style={buttonStyle("scam")}
          onClick={() => setActive("scam")}
        >
          🛡 Scam Detector
        </button>

        <button
          style={buttonStyle("url")}
          onClick={() => setActive("url")}
        >
          🌐 URL Checker
        </button>

        <button
          style={buttonStyle("email")}
          onClick={() => setActive("email")}
        >
          📧 Email Scanner
        </button>
        <button
  style={buttonStyle("chat")}
  onClick={() => setActive("chat")}
>
  🤖 AI Assistant
</button>
      </section>

      {active === "scam" && <ScamDetector />}
      {active === "url" && <UrlDetector />}
      {active === "email" && <EmailDetector />}
      {active === "chat" && <AIChat />}
    </>
  );
}

export default DetectorTabs;