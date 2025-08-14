"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [polls, setPolls] = useState([]);

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const createPoll = () => {
    if (question.trim() && options.every((opt) => opt.trim())) {
      const newPoll = {
        question,
        options,
        votes: Array(options.length).fill(0),
      };
      setPolls([...polls, newPoll]);
      setQuestion("");
      setOptions(["", ""]);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        padding: "30px",
        backgroundColor: "#fef9ff",
        minHeight: "100vh",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#6a0dad" }}>
          📊 Live Poll App
        </h1>
        <p style={{ color: "#555", fontSize: "1rem" }}>
          Create polls, share links, and see results in real-time.
        </p>
      </header>

      <section
        style={{
          background: "#fff0f6",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <h2 style={{ color: "#d6336c" }}>📝 Create a Poll</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Poll question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            style={{
              flex: "1 1 100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
          {options.map((opt, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Option ${index + 1}`}
              value={opt}
              onChange={(e) => handleOptionChange(index, e.target.value)}
              style={{
                flex: "1 1 calc(50% - 10px)",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={addOption}
            style={{
              padding: "10px 15px",
              backgroundColor: "#845ef7",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ➕ Add Option
          </button>
          <button
            onClick={createPoll}
            disabled={!question || options.some((opt) => !opt)}
            style={{
              padding: "10px 15px",
              backgroundColor:
                !question || options.some((opt) => !opt) ? "#ccc" : "#38d9a9",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor:
                !question || options.some((opt) => !opt)
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            ✅ Create Poll
          </button>
        </div>
      </section>

      <section style={{ maxWidth: "800px", margin: "30px auto" }}>
        <h2 style={{ color: "#1971c2" }}>📌 Existing Polls</h2>
        {polls.length === 0 && <p style={{ color: "#666" }}>No polls yet.</p>}
        {polls.map((poll, idx) => (
          <div
            key={idx}
            style={{
              background: "#e3fafc",
              padding: "15px",
              borderRadius: "12px",
              marginTop: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ color: "#0b7285" }}>{poll.question}</h3>
            <ul>
              {poll.options.map((opt, i) => (
                <li key={i} style={{ padding: "5px 0" }}>
                  {opt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
