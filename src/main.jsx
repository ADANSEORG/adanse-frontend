import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./AuthContext.jsx";
import PaymentCallback from "./components/PaymentCallback.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy.jsx";
import TermsOfService from "./components/TermsOfService.jsx";
import ResetPassword from "./components/ResetPassword.jsx";
import StatusPage from "./components/StatusPage.jsx";
import "./styles.css";

/*
 * /payment/callback, /privacy, /terms, and /reset-password are their own
 * pages. Everything else falls through to App, which reads the path only
 * for /account and /credits (see viewRoutes.js) and otherwise keeps
 * deciding what to show via its in-memory `step` state. The four pages
 * render regardless of auth state, same as App does while signed out (it
 * shows AuthScreen, at whatever URL was asked for).
 */
/*
 * Maintenance switch: with VITE_MAINTENANCE=true every route except the
 * legal pages shows StatusPage instead of the app, and AuthProvider never
 * mounts, so nothing tries to reach the backend.
 */
const MAINTENANCE = import.meta.env.VITE_MAINTENANCE === "true";

ReactDOM.createRoot(document.getElementById("root")).render(
  MAINTENANCE ? (
    <React.StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route
            path="/*"
            element={
              <StatusPage
                returnDate={import.meta.env.VITE_MAINTENANCE_UNTIL}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </React.StrictMode>
  ) : (
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/payment/callback" element={<PaymentCallback />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/*" element={<App />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
  )
);
