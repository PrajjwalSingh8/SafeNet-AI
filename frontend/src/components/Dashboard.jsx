import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaGlobe,
  FaBolt,
  FaBug
} from "react-icons/fa";

const cards = [
  {
    icon: <FaShieldAlt />,
    value: "98%",
    title: "Threat Detection",
  },
  {
    icon: <FaGlobe />,
    value: "120+",
    title: "Countries Protected",
  },
  {
    icon: <FaBolt />,
    value: "0.2s",
    title: "AI Response",
  },
  {
    icon: <FaBug />,
    value: "15K+",
    title: "Threats Blocked",
  },
];

function Dashboard() {
  return (
    <section className="dashboard">

      <h2>Live AI Security Dashboard</h2>

      <p>
        Real-time cybersecurity insights powered by Artificial Intelligence.
      </p>

      <div className="dashboard-grid">

        {cards.map((card) => (
          <motion.div
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            key={card.title}
            className="dashboard-card"
          >
            <div className="dashboard-icon">
              {card.icon}
            </div>

            <h1>{card.value}</h1>

            <span>{card.title}</span>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Dashboard;