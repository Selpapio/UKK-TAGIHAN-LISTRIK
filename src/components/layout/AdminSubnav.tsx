import React from "react";
import { useAppContext } from "../../context/AppContext";

const AdminSubnav: React.FC = () => {
  const { state, dispatch } = useAppContext();

  return (
    <div className="bg-gray-200 p-2 flex space-x-4 border-b">
      <button
        onClick={() =>
          dispatch({ type: "SET_ADMIN_SUB_VIEW", payload: "customers" })
        }
        className={`px-4 py-2 rounded ${
          state.adminSubView === "customers"
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-300"
        }`}
      >
        Pelanggan
      </button>
      <button
        onClick={() =>
          dispatch({ type: "SET_ADMIN_SUB_VIEW", payload: "tagihan" })
        }
        className={`px-4 py-2 rounded ${
          state.adminSubView === "tagihan"
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-300"
        }`}
      >
        Tagihan
      </button>
      <button
        onClick={() =>
          dispatch({ type: "SET_ADMIN_SUB_VIEW", payload: "billing" })
        }
        className={`px-4 py-2 rounded ${
          state.adminSubView === "billing"
            ? "bg-blue-500 text-white"
            : "hover:bg-gray-300"
        }`}
      >
        Detail Tagihan
      </button>
    </div>
  );
};

export default AdminSubnav;
