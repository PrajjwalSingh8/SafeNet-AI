import { useState } from "react";

function AIChat() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const askAI = () => {
    if (!message.trim()) {
      alert("Please enter your question.");
      return;
    }

    const text = message.toLowerCase().trim();

    if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
      setReply(
        "👋 Hello! I am SafeNet AI Assistant.\n\nHow can I help you today?\n\nYou can ask me about Scam, OTP, Phishing, UPI, Password or Banking."
      );
    }

    else if (text.includes("otp")) {
      setReply(
        "⚠️ Never share your OTP with anyone. Banks never ask for OTP over calls or messages."
      );
    }

    else if (text.includes("phishing") || text.includes("link") || text.includes("website")) {
      setReply(
        "🌐 This may be a phishing attempt.\nAlways verify the website URL before logging in."
      );
    }

    else if (text.includes("password")) {
      setReply(
        "🔐 Use a strong password with at least 12 characters, uppercase, lowercase, numbers and symbols."
      );
    }

    else if (text.includes("upi")) {
      setReply(
        "💳 Never approve unknown UPI Collect Requests and never share your UPI PIN."
      );
    }

    else if (text.includes("bank")) {
      setReply(
        "🏦 Banks never ask for your PIN, OTP or CVV."
      );
    }

    else if (text.includes("scam") || text.includes("fraud")) {
      setReply(
        "🛡️ This looks like a scam-related query.\nAvoid suspicious links and never share personal information."
      );
    }

    else if (text.includes("email")) {
      setReply(
        "📧 Be careful with unknown emails. Never open suspicious attachments or links."
      );
    }

    else {
      setReply(
        "🤖 Sorry, I can answer only cyber security questions.\n\nTry asking about:\n• OTP\n• Scam\n• Phishing\n• Password\n• UPI\n• Banking"
      );
    }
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
      <h2 style={{ fontSize: "40px" }}>🤖 AI Security Assistant</h2>

      <p style={{ color: "#cbd5e1", marginBottom: "30px" }}>
        Ask SafeNet AI anything about cyber security.
      </p>

      <textarea
        rows="5"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Example: I received an OTP message..."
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
        onClick={askAI}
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
        Ask AI
      </button>

      {reply && (
        <div
          style={{
            margin: "40px auto",
            maxWidth: "700px",
            background: "#1f2937",
            padding: "30px",
            borderRadius: "18px",
            border: "2px solid #3b82f6",
            whiteSpace: "pre-line",
          }}
        >
          <h3>🤖 SafeNet AI</h3>
          <p>{reply}</p>
        </div>
      )}
    </section>
  );
}

export default AIChat;