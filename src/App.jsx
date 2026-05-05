import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./component/Navbar"; 
import Home from "./pages/Home";
import AddMemory from "./pages/AddMemory";
import Auth from "./pages/Auth";
import Scanner from "./pages/Scanner";
import Profile from "./pages/Profile"; 
import CustomCursor from "./component/CustomCursor";
import './index.css';

function App() {
  const [theme, setTheme] = useState("dark");
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [currentUser, setCurrentUser] = useState(null); 
  
  const [showGuide, setShowGuide] = useState(false); 
  
  const [memories, setMemories] = useState([
    { id: 1, title: "The Long Night", date: "Winter 2024", house: "House Stark", text: "The first code was written. We survived the bugs." }
  ]);

  useEffect(() => {
    const hasSeenGuide = localStorage.getItem("hasSeenGuide");
    if (!hasSeenGuide) {
      setShowGuide(true);
      localStorage.setItem("hasSeenGuide", "true");
    }
  }, []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <Router>
      <div className={theme}>
        <CustomCursor />
        
        <div className="snow-container"></div>

        {/* --- MAESTER'S GUIDE (TOUR POPUP) --- */}
        {showGuide && (
          <div style={{
            position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
            backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(15px)",
            display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9000,
            padding: "20px",
            cursor: "none" 
          }}>
            {/* FIX: Yahan maxHeight aur overflowY: 'auto' add kiya hai taaki mobile me scroll ho sake */}
            <div className="parchment-card" style={{ maxWidth: "550px", maxHeight: "85vh", overflowY: "auto", position: "relative", border: "1px solid rgba(212, 175, 55, 0.4)", cursor: "none" }}>
              <h2 style={{ fontSize: "2.2rem", color: "#d4af37", marginBottom: "10px", textAlign: "center", textShadow: "0 0 15px rgba(212, 175, 55, 0.4)" }}>
                Welcome to Westeros
              </h2>
              <p style={{ color: "#e0d5b5", textAlign: "center", marginBottom: "25px", fontStyle: "italic", fontSize: "1.1rem" }}>
                A quick guide for travelers new to the realm. Here is what our ancient words mean:
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "30px" }}>
                <div style={{ padding: "15px 20px", background: "rgba(255,255,255,0.05)", borderRadius: "16px", borderLeft: "4px solid #d4af37" }}>
                  <strong style={{ color: "#d4af37", fontSize: "1.3rem", fontFamily: "'Cinzel', serif" }}>📜 The Realm</strong>
                  <p style={{ margin: "5px 0 0 0", fontSize: "1.05rem" }}>Home / Feed (Read all the memories and posts shared by others).</p>
                </div>
                <div style={{ padding: "15px 20px", background: "rgba(255,255,255,0.05)", borderRadius: "16px", borderLeft: "4px solid #8b0000" }}>
                  <strong style={{ color: "#8b0000", fontSize: "1.3rem", fontFamily: "'Cinzel', serif" }}>🦅 Send Raven</strong>
                  <p style={{ margin: "5px 0 0 0", fontSize: "1.05rem" }}>Add Memory (Write and publish a new post or story to the feed).</p>
                </div>
                <div style={{ padding: "15px 20px", background: "rgba(255,255,255,0.05)", borderRadius: "16px", borderLeft: "4px solid #0f4c75" }}>
                  <strong style={{ color: "#0f4c75", fontSize: "1.3rem", fontFamily: "'Cinzel', serif" }}>👁️ The Oracle</strong>
                  <p style={{ margin: "5px 0 0 0", fontSize: "1.05rem" }}>Scanner (Scan QR codes or secret texts to reveal hidden lore).</p>
                </div>
                <div style={{ padding: "15px 20px", background: "rgba(255,255,255,0.05)", borderRadius: "16px", borderLeft: "4px solid #d4af37" }}>
                  <strong style={{ color: "#d4af37", fontSize: "1.3rem", fontFamily: "'Cinzel', serif" }}>🏰 Enter / My Realm</strong>
                  <p style={{ margin: "5px 0 0 0", fontSize: "1.05rem" }}>Login / Profile (Manage your account and edit your identity).</p>
                </div>
              </div>

              <button onClick={() => setShowGuide(false)} style={{
                width: "100%", padding: "15px", background: "linear-gradient(90deg, #5a0000, #8b0000)",
                color: "#fff", border: "none", borderRadius: "50px", cursor: "none",
                fontFamily: "'Cinzel', serif", fontSize: "1.2rem", fontWeight: "bold",
                boxShadow: "0 5px 20px rgba(139, 0, 0, 0.5)", transition: "all 0.3s"
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                I Understand, Enter the Realm
              </button>
            </div>
          </div>
        )}
        
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative", zIndex: 1 }}>
          <Navbar theme={theme} toggleTheme={toggleTheme} isLoggedIn={isLoggedIn} setShowGuide={setShowGuide} />
          <main style={{ flex: 1, padding: "20px" }}>
            <Routes>
              <Route path="/" element={<Home memories={memories} />} />
              <Route path="/add" element={<AddMemory setMemories={setMemories} />} />
              <Route path="/auth" element={<Auth setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} />} /> 
              <Route path="/scanner" element={<Scanner />} />
              <Route path="/profile" element={<Profile currentUser={currentUser} setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} />} /> 
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;