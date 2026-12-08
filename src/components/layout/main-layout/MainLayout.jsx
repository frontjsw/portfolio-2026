import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { Header, Footer } from "@/components";
import "./MainLayout.scss";
export const MainLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <main className="main-continer">
      <Header />
      <Outlet />
      <Footer />
    </main>
  );
};
