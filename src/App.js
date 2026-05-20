import React from "react";
import SearchPage from "./SearchPage";

export default function App() {
  return (
    <div className="app">
      <header className="head">
        <h1>Curry Quest (quick hack)</h1>
        <p style={{ margin: 0 }}>
          type a name and we'll try to find it using random API calls (yes it's
          hacky)
        </p>
      </header>

      <main style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
        <SearchPage />
      </main>

      <footer style={{ textAlign: "center", padding: 12, color: "#666" }}>
        demo — quick student code
      </footer>
    </div>
  );
}
