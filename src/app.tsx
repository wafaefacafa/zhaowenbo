import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import HomePage from "@/pages/HomePage/HomePage";
import RoutesPage from "@/pages/RoutesPage/RoutesPage";
import ShopPage from "@/pages/ShopPage/ShopPage";
import CommunityPage from "@/pages/CommunityPage/CommunityPage";
import EventsPage from "@/pages/EventsPage/EventsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="routes" element={<RoutesPage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="events" element={<EventsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
