/**
 * @file layouts/MainLayout.jsx
 * @description Semantic page wrapper. Composes Header → <Outlet> → Footer.
 * ChatWidget is mounted here so it is globally available on ALL routes.
 * Zero business logic lives here — purely structural.
 */

import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer     from "./Footer";
import ChatWidget from "@/features/chat/components/ChatWidget";

export default function MainLayout() {
  const location = useLocation();
  const isProjectRoute = location.pathname.startsWith('/projects/');

  return (
    <div className="page-layout">
      {!isProjectRoute && <Header />}
      <main id="main-content" className="container-shell page-main" role="main">
        <Outlet />
      </main>
      <Footer />

      {/* Floating AI assistant — fixed position, available on all pages */}
      <ChatWidget />
    </div>
  );
}
