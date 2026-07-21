import { useState } from "react";

function ScamDetector() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkScam = async () => {
    if (!message.trim()) {
      alert("Please enter a message first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      setResult(data);

      // Save Scan History
      const newScan = {
        type: "Scam Detector",
        result: data.status,
        time: new Date().toLocaleString(),
      };

      const history =
        JSON.parse(localStorage.getItem("scanHistory")) || [];

      history.unshift(newScan);

      localStorage.setItem(
        "scanHistory",
        JSON.stringify(history)
      );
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
        padding: "80px 10%",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "42px" }}>
        🔍 AI Scam Detector
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "35px",
        }}
      >
        Paste any SMS, Email or WhatsApp message.
      </p>

      <textarea
        rows="6"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste suspicious message here..."
        style={{
          width: "100%",
          maxWidth: "700px",
          padding: "20px",
          borderRadius: "15px",
          border: "none",
          resize: "none",
          fontSize: "17px",
        }}
      />

      <br />

      <button
        onClick={checkScam}
        style={{
          marginTop: "30px",
          padding: "15px 40px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        {loading ? "Checking..." : "Check Scam"}
      </button>

      {result && (
        <div
          style={{
            margin: "40px auto",
            maxWidth: "700px",
            background: "#1f2937",
            padding: "30px",
            borderRadius: "20px",
            border: result.status.includes("Scam")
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

export default ScamDetector;