function FeatureCard({ icon, title, description }) {
  return (
    <div
      style={{
        width: "280px",
        minHeight: "280px",
        padding: "30px",
        borderRadius: "22px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.12)",
        color: "white",
        textAlign: "center",
        transition: "all 0.35s ease",
        cursor: "pointer",
        boxShadow: "0 15px 35px rgba(0,0,0,.25)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-12px) scale(1.04)";
        e.currentTarget.style.boxShadow =
          "0 0 40px rgba(59,130,246,.45)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow =
          "0 15px 35px rgba(0,0,0,.25)";
      }}
    >
      <div
        style={{
          fontSize: "60px",
          marginBottom: "22px",
        }}
      >
        {icon}
      </div>

      <h2
        style={{
          fontSize: "28px",
          marginBottom: "18px",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: "#d1d5db",
          lineHeight: "28px",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;