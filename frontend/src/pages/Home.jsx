import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import UrlDetector from "../components/UrlDetector";
import ScamDetector from "../components/ScamDetector";

function Home() {
  return (
    <>
      <Hero />

      {/* Feature Cards */}
      <div
        style={{
          background: "#0f172a",
          display: "flex",
          justifyContent: "center",
          gap: "35px",
          padding: "80px",
          flexWrap: "wrap",
        }}
      >
        <FeatureCard
          icon="🛡️"
          title="Scam Detector"
          description="Detect Digital Arrest and Online Scams."
        />

        <FeatureCard
          icon="🌐"
          title="Phishing Detector"
          description="Check Fake Websites instantly."
        />

        <FeatureCard
          icon="💵"
          title="Currency Scanner"
          description="Detect Fake Currency Notes."
        />

        <FeatureCard
          icon="🤖"
          title="AI Assistant"
          description="24/7 AI Security Assistant."
        />
      </div>

      {/* Statistics */}
      <section
        style={{
          background: "linear-gradient(180deg,#111827,#0f172a)",
          padding: "80px 10%",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "25px",
          }}
        >
          {[
            { value: "98%", label: "Detection Accuracy" },
            { value: "2500+", label: "Threats Detected" },
            { value: "24/7", label: "Monitoring" },
            { value: "99.9%", label: "Availability" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: "1",
                minWidth: "220px",
                background: "rgba(255,255,255,.06)",
                backdropFilter: "blur(12px)",
                borderRadius: "18px",
                padding: "35px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,.1)",
                transition: ".3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 0 30px rgba(59,130,246,.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <h1
                style={{
                  color: "#3b82f6",
                  fontSize: "52px",
                  marginBottom: "15px",
                }}
              >
                {item.value}
              </h1>

              <p
                style={{
                  color: "#d1d5db",
                  fontSize: "18px",
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Scam Detector */}
      <ScamDetector />
      <UrlDetector />

      <Footer />
    </>
  );
}

export default Home;