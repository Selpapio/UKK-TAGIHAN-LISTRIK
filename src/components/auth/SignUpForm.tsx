import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";

const SignupForm: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [name, setName] = useState(state.name);
  const [email, setEmail] = useState(state.email);
  const [password, setPassword] = useState(state.password);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      alert(`Akun ${name} berhasil dibuat!`);
      dispatch({ type: "SET_VIEW", payload: "login" });
    } else {
      alert("Semua field harus diisi.");
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <div className="mb-4">
        <label className="block text-gray-700">Nama</label>
        <input
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Username</label>
        <input
          type="email"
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
        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
      >
        Registrasi
      </button>
    </form>
  );
};

export default SignupForm;
