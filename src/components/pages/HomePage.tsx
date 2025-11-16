import React, { useEffect } from "react";
import Navbar from "../layout/Navbar";
import Subnav from "../layout/Subnav";
import DashboardView from "../views/DashboardView"; // <-- Import default
import ProfileView from "../views/ProfileView";
import SettingsView from "../views/SettingsView";
import { useAppContext } from "../../context/AppContext";

const HomePage: React.FC = () => {
  const { state } = useAppContext();

  useEffect(() => {
    const u = localStorage.getItem("currentUser");
    if (u) {
      const found = u; // We assume it's valid if stored
      if (found) {
        // Dispatch action to set user if needed on mount
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Subnav />
      <main className="container mx-auto p-6">
        {state.subView === "dashboard" && <DashboardView />}
        {state.subView === "profile" && <ProfileView />}
        {state.subView === "settings" && <SettingsView />}
      </main>
    </div>
  );
};

export default HomePage;