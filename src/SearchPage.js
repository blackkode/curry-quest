import React, { useState } from "react";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [recipe, setRecipe] = useState("");
  const [videoId, setVideoId] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function searchRecipe(e) {
    e.preventDefault();

    setLoading(true);
    setRecipe("");
    setMsg("");

    try {
      const res = await fetch(`http://localhost:5000/recipe/${q}`);

      const data = await res.json();

      console.log(data);

      if (data.error) {
        setMsg(data.error);
      } else {
        setRecipe(data.recipe);
        setVideoId(data.videoId);
      }
    } catch (err) {
      console.log(err);
      setMsg("Frontend API error");
    }

    setLoading(false);
  }

  return (
    <div
      style={{
        padding: 30,
        fontFamily: "Arial",
        maxWidth: 900,
        margin: "auto",
      }}
    >
      <h1>AI Recipe Summarizer</h1>

      <form
        onSubmit={searchRecipe}
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search dosa, biryani..."
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: 8,
          }}
        >
          Search
        </button>
      </form>

      {loading && <p>Generating AI recipe...</p>}

      {msg && <p style={{ color: "red" }}>{msg}</p>}

      {videoId && (
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      )}

      {recipe && (
        <div
          style={{
            marginTop: 20,
            background: "#f5f5f5",
            padding: 20,
            borderRadius: 10,
            whiteSpace: "pre-wrap",
            lineHeight: 1.7,
          }}
        >
          {recipe}
        </div>
      )}
    </div>
  );
}
