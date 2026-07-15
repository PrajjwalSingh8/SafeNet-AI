import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <>
      <section
        style={{
          minHeight: "90vh",
          background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "80px 10%",
          flexWrap: "wrap",
        }}
      >
        {/* Left Side */}
        <div
          style={{
            flex: 1,
            minWidth: "320px",
          }}
        >
          <h1
            style={{
              fontSize: "64px",
              marginBottom: "20px",
            }}
          >
            🛡️ SafeNet AI
          </h1>

          <h2
            style={{
              fontSize: "34px",
              marginBottom: "25px",
            }}
          >
            AI-Powered Digital Public Safety Platform
          </h2>

          <p
            style={{
              fontSize: "20px",
              color: "#cbd5e1",
              lineHeight: "1.7",
              maxWidth: "650px",
            }}
          >
            Detect Digital Arrest Scams, Phishing Websites,
            Fake Currency and Online Fraud using Artificial Intelligence.
          </p>

          <div
            style={{
              marginTop: "40px",
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
              style={{
                padding: "16px 38px",
                background: "linear-gradient(90deg,#2563eb,#3b82f6)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
                boxShadow: "0 0 20px rgba(59,130,246,.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-5px) scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 0 35px rgba(59,130,246,.8)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 0 20px rgba(59,130,246,.4)";
              }}
            >
              Get Started
            </button>

            <button
              style={{
                padding: "16px 38px",
                background: "transparent",
                color: "white",
                border: "2px solid #3b82f6",
                borderRadius: "12px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#3b82f6";
                e.currentTarget.style.transform = "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div
          style={{
            flex: 1,
            minWidth: "300px",
            textAlign: "center",
            marginTop: "40px",
          }}
        >
          <img
            src={heroImage}
            alt="AI Security"
            style={{
              width: "520px",
              maxWidth: "100%",
              animation: "float 4s ease-in-out infinite",
              filter: "drop-shadow(0 0 25px rgba(59,130,246,0.5))",
            }}
          />
        </div>
      </section>

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-18px);
          }
          100% {
            transform: translateY(0px);
          }
        }
      `}</style>
    </>
  );
}

export default Hero;