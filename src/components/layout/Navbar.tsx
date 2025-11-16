import React from "react";
import { useAppContext } from "../../context/AppContext";

const Navbar: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("currentUser");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Aplikasi Pembayaran Listrik Pasca Bayar Melalui Payment Point Online
          Bank (PPOB)
        </h1>
        <div className="flex space-x-4">
          {!state.isAdmin && (
            <button
              onClick={() =>
                dispatch({ type: "SET_SUB_VIEW", payload: "dashboard" })
              }
              className="hover:bg-blue-700 px-3 py-1 rounded"
            >
              Beranda
            </button>
          )}
          <button
            onClick={handleLogout}
            className="hover:bg-blue-700 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
