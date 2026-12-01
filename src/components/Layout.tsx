import { Outlet } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Marquee } from "./Marquee";
import { MobileMenu } from "./MobileMenu";
import { QuickView } from "./QuickView";
import { ComingSoonModal } from "./ComingSoon";
import { SmoothScroll } from "./SmoothScroll";
import { SearchOverlay } from "./SearchOverlay";
import { Toasts } from "./Toasts";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SmoothScroll />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Marquee />
      <Footer />
      <SearchOverlay />
      <CartDrawer />
      <QuickView />
      <ComingSoonModal />
      <MobileMenu />
      <Toasts />
    </div>
  );
}
