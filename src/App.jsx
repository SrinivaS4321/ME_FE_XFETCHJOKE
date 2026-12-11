
import React, { useState } from "react";
import "./App.css";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchJoke = async () => {
    if (loading) return;

    setLoading(true);
    setError(false);
    setJoke(null);

    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      if (
        !data ||
        typeof data.setup !== "string" ||
        typeof data.punchline !== "string"
      ) {
        throw new Error("Invalid API response");
      }

      setJoke(data);
    } catch (err) {
      console.error("Error fetching joke:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="joke-card">
        <h1>Random Joke</h1>

        <button
          type="button"
          onClick={fetchJoke}
          disabled={loading}
        >
          {loading
            ? "Fetching..."
            : error
            ? "Try again"
            : "Fetch joke"}
        </button>

        <div className="joke-section">
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="error-message" role="alert">
              Could not fetch a joke. Try again.
            </p>
          ) : joke ? (
            <div className="joke-content">
              <p>
                <strong>Setup:</strong> {joke.setup}
              </p>
              <p>
                <strong>Punchline:</strong> {joke.punchline}
              </p>
            </div>
          ) : (
            <p>Click the button to fetch a fresh one.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
