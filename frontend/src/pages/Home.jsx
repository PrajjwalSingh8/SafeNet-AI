import ScanHistory from "../components/ScanHistory";
import ActivityFeed from "../components/ActivityFeed";
import Dashboard from "../components/Dashboard";
import DetectorTabs from "../components/DetectorTabs";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";

function Home() {
  return (
    <>
      {/* Home */}
      <section id="home">
        <Hero />
      </section>

      {/* Features */}
      <section id="features">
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
      </section>

      {/* Statistics */}
      <section
        id="statistics"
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

      {/* Dashboard */}
      <Dashboard />

      {/* Activity */}
      <ActivityFeed />

      {/* Scan History */}
      <ScanHistory />

      {/* AI Center */}
      <section id="aicenter">
        <DetectorTabs />
      </section>

      {/* About */}
      <section id="about">
        <div
          style={{
            background: "#0f172a",
            color: "white",
            padding: "80px 10%",
            textAlign: "center",
          }}
        >
          <h2>About SafeNet AI</h2>

          <p
            style={{
              maxWidth: "800px",
              margin: "20px auto",
              color: "#cbd5e1",
              lineHeight: "1.8",
            }}
          >
            SafeNet AI is an AI-powered cybersecurity platform developed
            using React and Flask. It helps users detect scam messages,
            phishing websites, suspicious emails, and provides an AI
            assistant for cybersecurity awareness.
          </p>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact">
        <Footer />
      </footer>
    </>
  );
}

export default Home;