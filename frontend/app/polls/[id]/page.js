"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function api(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    ...options,
  });
  if (!res.ok) {
    let msg = "Request failed";
    try {
      msg = (await res.json()).message || msg;
    } catch {}
    throw new Error(msg);
  }
  return res.json();
}

export default function PollPage() {
  const { id } = useParams();
  const [poll, setPoll] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [alreadyVoted, setAlreadyVoted] = useState(false);

  const totalVotes = useMemo(
    () => (poll ? poll.options.reduce((s, o) => s + (o.votes || 0), 0) : 0),
    [poll]
  );

  const loadPoll = async () => {
    try {
      const data = await api(`/api/polls/${id}`);
      setPoll(data);
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    loadPoll();
    // simple client-side block to reduce duplicate votes (not secure)
    const flag = localStorage.getItem(`voted_${id}`);
    setAlreadyVoted(!!flag);
  }, [id]);

  const handleVote = async (optionId) => {
    if (alreadyVoted) {
      alert("You already voted (client-side check).");
      return;
    }
    try {
      setSubmitting(true);
      const updated = await api(`/api/polls/${id}/vote`, {
        method: "POST",
        body: JSON.stringify({ optionId }),
      });
      setPoll(updated);
      localStorage.setItem(`voted_${id}`, "true");
      setAlreadyVoted(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!poll) return <p>Loading...</p>;

  return (
    <div>
      <a href="/" style={{ textDecoration: "none" }}>
        ← Back
      </a>
      <h2 style={{ marginTop: 8 }}>{poll.question}</h2>

      <div style={{ marginTop: 12 }}>
        {poll.options.map((opt) => {
          const percent =
            totalVotes === 0 ? 0 : Math.round((opt.votes / totalVotes) * 100);
          return (
            <div
              key={opt._id}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                borderRadius: 6,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <div style={{ flex: 1 }}>
                  <strong>{opt.text}</strong>
                  <div
                    style={{
                      height: 8,
                      background: "#eee",
                      borderRadius: 4,
                      marginTop: 6,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${percent}%`,
                        height: "100%",
                        background: "#888",
                      }}
                    />
                  </div>
                  <small>
                    {opt.votes} vote(s) — {percent}%
                  </small>
                </div>
                <button
                  onClick={() => handleVote(opt._id)}
                  disabled={submitting}
                  style={{ whiteSpace: "nowrap" }}
                >
                  Vote
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p style={{ color: "#666" }}>
        Total votes: <strong>{totalVotes}</strong>
      </p>
      {alreadyVoted && <p>✅ Thanks for voting!</p>}
    </div>
  );
}
