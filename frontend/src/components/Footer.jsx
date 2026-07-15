function Footer() {
  return (
    <footer
      style={{
        background: "#020617",
        color: "white",
        padding: "60px 10%",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        <div>
          <h2
            style={{
              color: "#3b82f6",
              marginBottom: "15px",
            }}
          >
            🛡️ SafeNet AI
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              maxWidth: "320px",
              lineHeight: "28px",
            }}
          >
            AI-powered platform to protect citizens from
            phishing attacks, fake currency, digital arrest
            scams and online fraud.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <p>Home</p>
          <p>Features</p>
          <p>About</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p>📧 support@safenetai.com</p>
          <p>📍 India</p>
        </div>
      </div>

      <hr
        style={{
          margin: "35px 0",
          border: "1px solid #334155",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        © 2026 SafeNet AI • ET AI Hackathon Project
      </p>
    </footer>
  );
}

export default Footer;