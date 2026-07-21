import { useNavigate } from "react-router-dom";

function AIAssistant() {
  const navigate = useNavigate();

  return (
    <div className="feature-card">
      <div className="feature-icon">🤖</div>

      <h2>AI Assistant</h2>

      <p>
        Ask anything about scams, phishing,
        passwords, banking and cyber security.
      </p>

      <button
        className="feature-btn"
        onClick={() => navigate("/assistant")}
      >
        Open Chat →
      </button>
    </div>
  );
}

export default AIAssistant;