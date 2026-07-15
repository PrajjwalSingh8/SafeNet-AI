function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: "0",
        zIndex: "1000",
        background: "rgba(15,23,42,.75)",
        backdropFilter: "blur(14px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 8%",
        borderBottom: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <h2
        style={{
          color: "#3b82f6",
          fontSize: "30px",
          cursor: "pointer",
        }}
      >
        🛡️ SafeNet AI
      </h2>

      <div
        style={{
          display: "flex",
          gap: "35px",
          color: "white",
          fontSize: "17px",
          fontWeight: "500",
        }}
      >
        <p style={{ cursor: "pointer" }}>Home</p>
        <p style={{ cursor: "pointer" }}>Features</p>
        <p style={{ cursor: "pointer" }}>Statistics</p>
        <p style={{ cursor: "pointer" }}>Contact</p>
      </div>
    </nav>
  );
}

export default Navbar;