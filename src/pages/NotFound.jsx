import React from "react";
import NavBar from "../components/NavBar";

export default function NotFound() {
  return (
    <div>
      <NavBar />
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">404 — Not Found</h2>
      </div>
    </div>
  );
}
