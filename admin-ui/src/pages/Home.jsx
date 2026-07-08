import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex items-center gap-6">
        <Link
          to="/login"
          className="text-white px-4 py-2 rounded"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          Login
        </Link>

        <span className="text-gray-300">|</span>

        <Link
          to="/register"
          className="text-white px-4 py-2 rounded"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          Register
        </Link>
      </div>
    </div>
  );
}

export default Home;
