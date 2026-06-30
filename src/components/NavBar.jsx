import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-xl font-bold text-primary">
          QuizApp
        </Link>
        <Link to="/" className="text-gray-600 hover:text-primary">
          Home
        </Link>
        <Link to="/leaderboard" className="text-gray-600 hover:text-primary">
          Leaderboard
        </Link>
        {user?.role === "admin" && (
          <Link to="/admin" className="text-gray-600 hover:text-primary">
            Admin
          </Link>
        )}
      </div>
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-sm text-gray-700">
              Welcome, <strong>{user.username}</strong>
            </span>
            <button onClick={logout} className="btn">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
