import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { Brands } from "./pages/Brands";
import { ProductDetail } from "./pages/ProductDetail";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { OrderSuccess } from "./pages/OrderSuccess";
import { Wishlist } from "./pages/Wishlist";
import { Account } from "./pages/Account";
import { Blog } from "./pages/Blog";
import { BlogPost } from "./pages/BlogPost";
import { About } from "./pages/About";
import { Contacts } from "./pages/Contacts";
import { Faq } from "./pages/Faq";
import { StaticPage } from "./pages/StaticPage";
import { TrackOrder } from "./pages/TrackOrder";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop key="sidebar" />} />
        <Route path="/categories" element={<Shop key="categories" layout="categories" />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/shipping" element={<StaticPage kind="shipping" />} />
        <Route path="/returns" element={<StaticPage kind="returns" />} />
        <Route path="/careers" element={<StaticPage kind="careers" />} />
        <Route path="/terms" element={<StaticPage kind="terms" />} />
        <Route path="/privacy" element={<StaticPage kind="privacy" />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
