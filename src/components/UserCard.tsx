import React from "react";

interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio?: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface UserCardProps {
  user: GitHubUser;
}

const UserCard = ({ user }: UserCardProps) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "20px",
        maxWidth: "300px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0,1)",
      }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        style={{ width: "100px", borderRadius: "50%" }}
      />
      <h2>{user.name || user.login}</h2>

      {user.bio ? (
        <p style={{ fontStyle: "italic" }}>"{user.bio}</p>
      ) : (
        <p>No bio available</p>
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          margin: "15px 0",
        }}
      >
        <div>
          <strong>Repos</strong>
          <div>{user.public_repos}</div>
        </div>
        <div>
          <strong>Followers</strong>
          <div>{user.followers}</div>
        </div>
      </div>
      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "inline-block",
          marginTop: "10px",
          textDecoration: "none",
          color: "blue",
        }}
      >
        View Profile
      </a>
    </div>
  );
};

export default UserCard;
