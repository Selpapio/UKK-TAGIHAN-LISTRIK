import React from "react";
import { useAppContext } from "../../context/AppContext";

const Subnav: React.FC = () => {
  const { state, dispatch } = useAppContext();

  return (
    <div className="bg-gray-200 p-2 flex space-x-4 border-b">
      <button
        onClick={() => dispatch({ type: "SET_SUB_VIEW", payload: "dashboard" })}
        className={`px-4 py-2 rounded ${
          state.subView === "dashboard"
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-300"
        }`}
      >
        Beranda
      </button>
      <button
        onClick={() => dispatch({ type: "SET_SUB_VIEW", payload: "profile" })}
        className={`px-4 py-2 rounded ${
          state.subView === "profile"
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-300"
        }`}
      >
        Pelanggan
      </button>
      <button
        onClick={() => dispatch({ type: "SET_SUB_VIEW", payload: "settings" })}
        className={`px-4 py-2 rounded ${
          state.subView === "settings"
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-300"
        }`}
      >
        Detail Tagihan
      </button>
    </div>
  );
};

export default Subnav;
