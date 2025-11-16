import React from "react";
import SignupForm from "../auth/SignUpForm"; // <-- Pastikan nama file sesuai
import { useAppContext } from "../../context/AppContext";

const SignupPage: React.FC = () => {
  const { dispatch } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Registrasi</h2>
        <SignupForm />
        <p className="mt-4 text-center">
          Sudah punya akun?{" "}
          <button
            onClick={() => dispatch({ type: "SET_VIEW", payload: "login" })}
            className="text-blue-600 hover:underline"
          >
            Login di sini
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;