import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Watermark from "../components/Watermark";
import ContactWidget from "../components/ContactWidget";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-paper text-ink dark:bg-abyss dark:text-white">
      <Watermark />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
      <ContactWidget />
    </div>
  );
}
