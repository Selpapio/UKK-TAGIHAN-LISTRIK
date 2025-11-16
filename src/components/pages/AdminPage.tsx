import React from "react";
import AdminCustomersView from "../views/AdminCustomersView";
import AdminBillingView from "../views/AdminBillingView";
import AdminTagihanView from "../views/AdminTagihanView";
import AdminSubnav from "../layout/AdminSubnav";
import { useAppContext } from "../../context/AppContext";

const AdminPage: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("currentUser");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Navbar */}
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">
            Dashboard Admin - Listrik Pasca Bayar
          </h1>
          <button
            onClick={handleLogout}
            className="hover:bg-blue-700 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </nav>

      <AdminSubnav />

      <main className="container mx-auto p-6">
        {state.adminSubView === "customers" && <AdminCustomersView />}
        {state.adminSubView === "billing" && <AdminBillingView />}
        {state.adminSubView === "tagihan" && <AdminTagihanView />}
      </main>
    </div>
  );
};

export default AdminPage;
