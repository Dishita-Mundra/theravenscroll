import { Link, useLocation } from "react-router-dom";
import { Scroll, Feather, User, Eye, HelpCircle } from "lucide-react"; 
import { useState } from "react";

export default function Navbar({ theme, isLoggedIn, setShowGuide }) {
  const location = useLocation();
  const [isHelpHovered, setIsHelpHovered] = useState(false);

  const navStyle = {
    backgroundColor: theme === "dark" ? "transparent" : "#2b1b0e",
    display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? "#d4af37" : (theme === "dark" ? "#f4e4bc" : "#e8dcc4"),
    textDecoration: "none", fontSize: "1.1rem", fontFamily: "'Cinzel', serif",
    display: "flex", alignItems: "center", gap: "5px", transition: "color 0.3s",
    fontWeight: "bold"
  });

  return (
    <nav style={navStyle}>

      <Link to="/" style={{ textDecoration: "none" }}>
        <div className="title-container">
          <div className="small-gola"></div>
          <Scroll size={28} color="#d4af37" style={{ zIndex: 2 }} /> 
          <h1 className="title-glow" style={{ margin: 0, fontSize: "2rem" }}>
            THE RAVEN SCROLL
          </h1>
        </div>
      </Link>
      
      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        <Link to="/" style={linkStyle("/")}>The Realm</Link>
        <Link to="/add" style={linkStyle("/add")}><Feather size={18} /> Send Raven</Link>
        <Link to="/scanner" style={linkStyle("/scanner")}><Eye size={18} /> The Oracle</Link>
        
        {isLoggedIn ? (
          <Link to="/profile" style={linkStyle("/profile")}><User size={18} /> My Profile</Link>
        ) : (
          <Link to="/auth" style={linkStyle("/auth")}><User size={18} /> Enter Realm</Link>
        )}

        {/* Z-INDEX AUR POSITION HATA DIYA TAAKI CURSOR NA CHHUPE */}
        <button 
          onClick={() => setShowGuide(true)}
          onMouseEnter={() => setIsHelpHovered(true)}
          onMouseLeave={() => setIsHelpHovered(false)}
          style={{
            background: isHelpHovered ? "rgba(212, 175, 55, 0.2)" : "rgba(212, 175, 55, 0.05)",
            border: "1px solid rgba(212, 175, 55, 0.4)", 
            borderRadius: "50%", 
            padding: "8px", 
            color: "#d4af37",
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            transition: "all 0.3s ease",
            transform: isHelpHovered ? "translateY(-5px)" : "translateY(0)",
            boxShadow: isHelpHovered ? "0 8px 20px rgba(212, 175, 55, 0.4)" : "none",
            cursor: "none" 
          }}
        >
          <HelpCircle size={20} />
        </button>
      </div>
    </nav>
  );
}