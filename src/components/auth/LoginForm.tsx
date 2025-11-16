import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { USERS } from "../../data/users";

const LoginForm: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [email, setEmail] = useState(state.email);
  const [password, setPassword] = useState(state.password);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Username dan password harus diisi.");
      return;
    }

    // Check if login as admin
    if (email === "admin" && password === "admin123") {
      dispatch({ type: "SET_IS_ADMIN", payload: true });
      dispatch({ type: "SET_VIEW", payload: "admin-home" });
      alert("Login Admin berhasil!");
      return;
    }

    // Check if login as regular user
    const found = USERS.find(
      (u) => u.username === email && u.password === password
    );

    if (found) {
      dispatch({ type: "SET_CURRENT_USER", payload: found });
      dispatch({ type: "SET_IS_ADMIN", payload: false });
      localStorage.setItem("currentUser", found.username);
      dispatch({ type: "SET_VIEW", payload: "home" });
      alert(`Login berhasil! Selamat datang ${found.name}!`);
    } else {
      alert("Username atau password salah.");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <div className="mb-4">
        <label className="block text-gray-700">Username</label>
        <input
          type="Username"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Password</label>
        <input
          type="password"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;
