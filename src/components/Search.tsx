import React, { useState } from "react";

interface SearchProps {
  onSearch: (username: string) => void;
}

const Search = ({ onSearch }: SearchProps) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username);
      setUsername("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ margin: "20px 0", display: "flex", gap: "10px" }}
    >
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <button type="submit" style={{ padding: "10px 20px" }}>
        Search
      </button>
    </form>
  );
};

export default Search;
