function Navbar() {
  const menu = [
    "Home",
    "Features",
    "Statistics",
    "AI Center",
    "About",
    "Contact",
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 8%",
        background: "rgba(10,15,30,.82)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(255,255,255,.08)",
      }}
    >
      {/* Logo */}

      <div
  onClick={() => scrollToSection("home")}
  style={{
    display: "flex",
    alignItems: "center",
    gap: "14px",
    cursor: "pointer",
  }}
>
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "14px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg,#2563eb,#38bdf8)",
            fontSize: "28px",
          }}
        >
          🛡️
        </div>

        <div>
          <h2
            style={{
              color: "white",
              margin: 0,
            }}
          >
            SafeNet AI
          </h2>

          <p
            style={{
              color: "#94a3b8",
              margin: 0,
            }}
          >
            AI Powered Cyber Security
          </p>
        </div>
      </div>

      {/* Menu */}

      <div
        style={{
          display: "flex",
          gap: "28px",
          alignItems: "center",
        }}
      >
        {menu.map((item) => (
          <div
            key={item}
            onClick={() =>
              scrollToSection(
                item === "Home"
                  ? "home"
                  : item === "Features"
                  ? "features"
                  : item === "Statistics"
                  ? "statistics"
                  : item === "AI Center"
                  ? "aicenter"
                  : item === "About"
                  ? "about"
                  : "contact"
              )
            }
            style={{
              color: "#e2e8f0",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "17px",
            }}
          >
            {item}
          </div>
        ))}

        <button
          onClick={() => scrollToSection("home")}
          style={{
            padding: "12px 24px",
            border: "none",
            borderRadius: "12px",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontWeight: "700",
          }}
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}

export default Navbar;