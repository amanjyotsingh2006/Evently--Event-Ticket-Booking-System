
import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import DashboardHeader from "./DashboardHeader";
import DashboardFooter from "./DashboardFooter";

function Layout() {
  const location = useLocation();

  const checkAuth = () => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken");

    return Boolean(
      token &&
      token !== "undefined" &&
      token !== "null" &&
      token.trim() !== ""
    );
  };

  const [isLoggedIn, setIsLoggedIn] = useState(checkAuth);

  useEffect(() => {
    setIsLoggedIn(checkAuth());
  }, [location.pathname]);

  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(checkAuth());
    };

    window.addEventListener("authChange", handleAuthChange);

    return () => {
      window.removeEventListener("authChange", handleAuthChange);
    };
  }, []);

  return (
    <div className="app-layout min-h-screen flex flex-col">

      {isLoggedIn ? (
        <DashboardHeader />
      ) : (
        <Header />
      )}

      <main className="main-content flex-1">
        <Outlet />
      </main>

      {isLoggedIn ? (
        <DashboardFooter />
      ) : (
        <Footer />
      )}

    </div>
  );
}

export default Layout;
