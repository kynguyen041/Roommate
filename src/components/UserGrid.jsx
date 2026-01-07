// components/ShowCase.jsx (or rename to UserGrid.jsx)
import React from "react";
import UserCard from "./UserCard";
import { users } from "../data/user";
import "../../css/utilities.css";

export default function UserGrid() {
  return (
    <div className="user-grid">
      <div className="container py-4">
          {users.map((user) => (
            <UserCard
              key={user.id}
              avatar={user.avatar}
              firstName={user.firstName}
              lastName={user.lastName}
              houses={user.houses}
            />
          ))}
      </div>
    </div>
  );
}
