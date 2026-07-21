import { motion } from "framer-motion";

const activities = [
  {
    color: "#22c55e",
    title: "Phishing Website Blocked",
    time: "2 sec ago",
  },
  {
    color: "#ef4444",
    title: "Scam SMS Detected",
    time: "18 sec ago",
  },
  {
    color: "#3b82f6",
    title: "Email Verified Safe",
    time: "1 min ago",
  },
  {
    color: "#f59e0b",
    title: "Suspicious URL Scanned",
    time: "3 min ago",
  },
];

function ActivityFeed() {
  return (
    <section className="activity-section">

      <h2>Live Security Activity</h2>

      <div className="activity-list">

        {activities.map((item, index) => (
          <motion.div
            key={index}
            className="activity-card"
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="activity-dot"
              style={{ background: item.color }}
            />

            <div>

              <h3>{item.title}</h3>

              <p>{item.time}</p>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default ActivityFeed;