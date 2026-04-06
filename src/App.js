

import React, { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("es");

  const translateText = async () => {
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${text}&langpair=en|${language}`
      );
      const data = await res.json();
      setTranslated(data.responseData.translatedText);
    } catch (error) {
      setTranslated("Error translating text");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fb",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "#333" }}>Text Translator</h2>

        <input
          type="text"
          placeholder="Enter text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        <br /><br />

        <select
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="hi">Hindi</option>
          <option value="te">Telugu</option>
        </select>

        <br /><br />

        <button
          onClick={translateText}
          style={{
            padding: "10px 20px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Translate
        </button>

        <h3 style={{ marginTop: "20px", color: "#333" }}>
          {translated}
        </h3>
      </div>
    </div>
  );
}

export default App;