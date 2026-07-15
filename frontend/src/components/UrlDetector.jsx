import { useState } from "react";

function UrlDetector() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkUrl = async () => {
    if (!url.trim()) {
      alert("Please enter a website URL.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/check-url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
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
        background: "#0f172a",
        color: "white",
        padding: "80px 10%",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "40px" }}>
        🌐 Phishing URL Detector
      </h2>

      <p style={{ color: "#cbd5e1", marginBottom: "30px" }}>
        Enter a website URL to check whether it looks suspicious.
      </p>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com"
        style={{
          width: "100%",
          maxWidth: "700px",
          padding: "18px",
          borderRadius: "12px",
          border: "none",
          fontSize: "17px",
        }}
      />

      <br />

      <button
        onClick={checkUrl}
        style={{
          marginTop: "25px",
          padding: "15px 35px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        {loading ? "Checking..." : "Check Website"}
      </button>

      {result && (
        <div
          style={{
            margin: "40px auto",
            maxWidth: "700px",
            background: "#1f2937",
            padding: "30px",
            borderRadius: "18px",
            border: result.status.includes("Suspicious")
              ? "2px solid red"
              : "2px solid #22c55e",
          }}
        >
          <h2>{result.status}</h2>

          <h3>Confidence : {result.confidence}</h3>

          <h3>Reason</h3>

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

export default UrlDetector;