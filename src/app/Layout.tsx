import { Outlet, useLocation, useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import BottomNav from "../components/BottomNav";
import AmbientTechBG from "../components/AmbientTechBG";
import WhatsAppFloat from "../components/WhatsAppFloat";
import PageTransition from "../components/PageTransition";
import { useEffect } from "react";
import { analyticsInit, trackPageview } from "../lib/analytics";

export default function Layout() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  useEffect(() => {
    analyticsInit();
  }, []);

  useEffect(() => {
    trackPageview(`${pathname}${search}`);
  }, [pathname, search]);

  const active =
    pathname === "/"
      ? "home"
      : pathname.startsWith("/departments")
      ? "departments"
      : pathname.startsWith("/services")
      ? "services"
      : pathname.startsWith("/work")
      ? "work"
      : "contact";

  const onNav = (id: string) => {
    const map: Record<string, string> = {
      home: "/",
      departments: "/departments",
      services: "/services",
      work: "/work",
      contact: "/contact",
    };
    navigate(map[id] ?? "/");
  };

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-black text-white">
      <AmbientTechBG />
      <TopBar onNav={onNav} />

      {/* Keep padding so content never hides behind mobile bottom nav */}
      <main className="pb-24 md:pb-0">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <WhatsAppFloat />
      <div className="md:hidden">
        <BottomNav active={active} onNav={onNav} />
      </div>
    </div>
  );
}