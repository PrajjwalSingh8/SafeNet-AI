import { useEffect, useState } from "react";

function ScanHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("scanHistory")) || [];
    setHistory(saved);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("scanHistory");
    setHistory([]);
  };

  return (
    <section className="history-section">
      <h2>📜 Recent Scan History</h2>

      {history.length > 0 && (
        <button
          className="clear-history-btn"
          onClick={clearHistory}
        >
          🗑 Clear History
        </button>
      )}

      {history.length === 0 ? (
        <p className="empty-history">
          No Scan History Available
        </p>
      ) : (
        history.map((item, index) => (
          <div className="history-card" key={index}>
            <h3>{item.type}</h3>
            <p>{item.result}</p>
            <small>{item.time}</small>
          </div>
        ))
      )}
    </section>
  );
}

export default ScanHistory;