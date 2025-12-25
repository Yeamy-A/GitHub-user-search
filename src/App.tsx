import React, { useState } from "react";
import "./App.css";
import Search from "./components/Search";
import UserCard from "./components/UserCard";

interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio?: string;
  public_repos: number;
  followers: number;
  html_url: string; //link to profile
}
function App() {
  const [user, setUser] = useState<GitHubUser | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async (username: string) => {
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error("User not found!");
      }

      const data = (await response.json()) as GitHubUser;
      setUser(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px",
        fontFamily: "san-serif",
      }}
    >
      <h1>GitHub DevFinder 🔍</h1>

      <Search onSearch={fetchUser} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {user && <UserCard user={user} />}
    </div>
  );
}

export default App;
