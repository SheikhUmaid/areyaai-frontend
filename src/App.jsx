import { useEffect } from "react";
import { BrowserRouter, useLocation, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'sonner';
import { useSyncSavedState } from "./hooks/useSyncSavedState";

// Layout & Data
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";


// Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/login";
import MobileAuth from "./pages/MobileAuth";
import Register from "./pages/register";
import ForgotPassword from "./pages/forgotPassword";
import ResetPassword from "./pages/resetPassword";
import PublishPrompt from "./pages/uploadPage";
import SearchPage from "./pages/searchPage";
import TrendingPage from "./pages/trendingPage";
import SavedPage from "./pages/savedPage";
import ProfilePage from "./pages/profilePage";
import PolicyPage from "./pages/PolicyPage";
import AboutPage from "./pages/aboutPage";

// Components
import TheWall from "./components/TheWall";
import PromptDetails from "./components/promptDetails";

function AppInner() {
  useSyncSavedState();
  const { pathname } = useLocation();
  useEffect(() => {
    const title = pathname.split("/")[1].replaceAll("-", " ");
    document.title = title ? title[0].toUpperCase() + title.slice(1) + " | Areyaai" : "Areyaai | Discover and share AI prompts";
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
        {/* Public Out-of-Shell Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy-policy" element={<PolicyPage page="privacy" />} />
        <Route path="/terms" element={<PolicyPage page="terms" />} />
        <Route path="/data-deletion" element={<PolicyPage page="deletion" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mobile-auth" element={<MobileAuth />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Dashboard Shell Layout Routes */}
        <Route element={<Layout />}>
          {/* Public Out-of-Shell Routes inside Layout */}
          <Route path="/explore" element={<TheWall />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/prompt/:id" element={<PromptDetails />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Protected Routes */}
          <Route path="/saved" element={<ProtectedRoute><SavedPage /></ProtectedRoute>} />
          <Route path="/create-post" element={<ProtectedRoute><PublishPrompt /></ProtectedRoute>} />
          <Route path="/publish" element={<ProtectedRoute><PublishPrompt /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/edit-prompt/:id" element={<ProtectedRoute><PublishPrompt /></ProtectedRoute>} />
        </Route>

        {/* Fallback routes */}
        <Route path="/logout" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="bottom-center" richColors />
      <AppInner />
    </BrowserRouter>
  );
}

export default App;
