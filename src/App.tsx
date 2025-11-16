import React, { useEffect } from "react";
import LoginPage from "./components/pages/LoginPage";
import SignupPage from "./components/pages/SignupPage";
import HomePage from "./components/pages/HomePage";
import AdminPage from "./components/pages/AdminPage";
import { AppProvider, useAppContext } from "./context/AppContext";
import { USERS } from "./data/users";

const AppContent: React.FC = () => {
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    const u = localStorage.getItem("currentUser");
    if (u) {
      const found = USERS.find((x) => x.username === u);
      if (found) {
        dispatch({ type: "SET_CURRENT_USER", payload: found });
        dispatch({ type: "SET_VIEW", payload: "home" });
      }
    }
  }, [dispatch]);

  // Render different pages based on current view
  if (state.currentView === "login") {
    return <LoginPage />;
  }
  if (state.currentView === "signup") {
    return <SignupPage />;
  }
  if (state.currentView === "admin-home" && state.isAdmin) {
    return <AdminPage />;
  }
  // Default to home page
  return <HomePage />;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
