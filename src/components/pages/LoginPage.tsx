import React from "react";
import LoginForm from "../auth/LoginForm";
import { useAppContext } from "../../context/AppContext";

const LoginPage: React.FC = () => {
  const { dispatch } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <LoginForm />
        <p className="mt-4 text-center">
          Belum punya akun?{" "}
          <button
            onClick={() => dispatch({ type: "SET_VIEW", payload: "signup" })}
            className="text-blue-600 hover:underline"
          >
            Daftar di sini
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
