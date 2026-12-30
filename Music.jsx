import React, { useState } from "react";

function Music() {
  const [playing, setPlaying] = useState(false);

  return (
    <div style={styles.container}>
      {/* Animation CSS inga dhaan irukku */}
      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin { animation: rotate 5s linear infinite; }
      `}</style>

      <div style={styles.player}>
        <h2>🎵 Music Player</h2>

        <img
          src="https://picsum.photos/300"
          alt="song"
          className={playing ? "spin" : ""}
          style={styles.album}
        />

        <h3>Enna Solla Pogirai</h3>
        <p style={{ color: "gray" }}>Shankar Mahadevan</p>

        <div style={styles.controls}>
          <button style={styles.smallBtn}>⏮</button>
          <button style={styles.playBtn} onClick={() => setPlaying(!playing)}>
            {playing ? "⏸" : "▶"}
          </button>
          <button style={styles.smallBtn}>⏭</button>
        </div>

        <p>{playing ? "▶ Playing..." : "⏸ Paused"}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh", display: "flex", justifyContent: "center",
    alignItems: "center", background: "linear-gradient(135deg,#232526,#414345)",
    fontFamily: "Arial",
  },
  player: {
    background: "white", width: "320px", padding: "30px",
    textAlign: "center", borderRadius: "25px",
  },
  album: {
    width: "200px", height: "200px", borderRadius: "50%",
    margin: "20px 0", border: "6px solid #ff416c", objectFit: "cover",
  },
  controls: {
    display: "flex", justifyContent: "center",
    alignItems: "center", gap: "20px", margin: "20px 0",
  },
  playBtn: {
    width: "65px", height: "65px", borderRadius: "50%", border: "none",
    background: "#ff416c", color: "white", fontSize: "26px", cursor: "pointer",
  },
  smallBtn: {
    width: "45px", height: "45px", borderRadius: "50%", border: "none",
    background: "#eee", fontSize: "18px", cursor: "pointer",
  },
};

export default Music;