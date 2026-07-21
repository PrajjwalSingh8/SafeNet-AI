import { useState } from "react";

function EmailDetector() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkEmail = async () => {
    if (!email.trim()) {
      alert("Please paste an email first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/check-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        status: "❌ Backend Connection Failed",
        confidence: "--",
        reason: ["Unable to connect with Flask Backend."],
      });
    }

    setLoading(false);
  };

  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "80px 10%",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "40px" }}>
        📧 Email Scam Detector
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "30px",
        }}
      >
        Paste any suspicious email below.
      </p>

      <textarea
        rows="8"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Paste email here..."
        style={{
          width: "100%",
          maxWidth: "700px",
          padding: "20px",
          borderRadius: "12px",
          border: "none",
          resize: "none",
          fontSize: "16px",
        }}
      />

      <br />

      <button
        onClick={checkEmail}
        style={{
          marginTop: "25px",
          padding: "15px 35px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        {loading ? "Checking..." : "Check Email"}
      </button>

      {result && (
        <div
          style={{
            margin: "40px auto",
            maxWidth: "700px",
            background: "#1f2937",
            padding: "30px",
            borderRadius: "18px",
            border: result.status.includes("Scam")
              ? "2px solid red"
              : "2px solid #22c55e",
          }}
        >
          <h2>{result.status}</h2>

          <h3>Confidence: {result.confidence}</h3>

          <h3>Reasons</h3>

          <ul
            style={{
              textAlign: "left",
              display: "inline-block",
            }}
          >
            {result.reason.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default EmailDetector;