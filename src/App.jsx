
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [open, setOpen] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * 100,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 5 + 5,
        },
      ]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 200) - 100;
    const randomY = Math.floor(Math.random() * 200) - 100;
    setNoPosition({ x: randomX, y: randomY });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #ffe4e6, #fecdd3, #fda4af)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "20px",
      overflow: "hidden",
      position: "relative"
    }}>

      <audio autoPlay loop>
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "100vh", opacity: 1 }}
          animate={{ y: "-10vh", opacity: 0 }}
          transition={{ duration: heart.duration }}
          style={{
            position: "absolute",
            left: `${heart.left}%`,
            fontSize: heart.size,
          }}
        >
          ❤️
        </motion.div>
      ))}

      <h1 style={{ fontSize: "40px", color: "#be123c" }}>
        Happy Valentine’s Day Babai ❤️
      </h1>

      <p style={{ maxWidth: "600px", marginBottom: "20px" }}>
        Sushmita, from the moment you said yes on 04.08.2024,
        my life changed forever. That day will always be my favorite chapter.
      </p>

      <img
        src="/babai.jpg"
        alt="Sushmita and Me"
        style={{
          width: "300px",
          borderRadius: "20px",
          marginBottom: "30px"
        }}
      />

      <button
        onClick={() => setOpen(true)}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          borderRadius: "20px",
          border: "none",
          cursor: "pointer"
        }}
      >
        Babai, Will You Be My Valentine? 💘
      </button>

      {open && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center"
            }}
          >
            <h2>Say Yes ❤️</h2>
            <p>You already said yes once… but I want to ask you again forever.</p>

            <div style={{ marginTop: "20px" }}>
              <button
                onClick={() => alert("Yayyy! I love you Babai ❤️ Forever mine!")}
                style={{ marginRight: "10px", padding: "10px 20px" }}
              >
                Yes 💖
              </button>

              <motion.button
                onMouseEnter={moveNoButton}
                animate={{ x: noPosition.x, y: noPosition.y }}
                style={{ padding: "10px 20px" }}
              >
                No 🙈
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}

      <p style={{ marginTop: "40px", fontSize: "14px" }}>
        Made with all my love for Sushmita ❤️
      </p>
    </div>
  );
}
