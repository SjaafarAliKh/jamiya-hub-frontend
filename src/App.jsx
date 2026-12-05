import { useState, useEffect } from "react";
import { Route, Routes } from "react-router";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Homepage from "./pages/Homepage";
import Dashboard from "./pages/Dashboard";
import SignupPage from "./pages/auth/SignupPage";
import SignInPage from "./pages/auth/SigninPage";

import AllJamiya from "./pages/AllJamiya";
import JamiyaDetails from "./pages/JamiyaDetails";
import CreateJamiya from "./pages/CreateJamiya";
import UpdateJamiya from "./pages/UpdateJamiya";
import MyJamiyas from "./pages/MyJamiyas";

import MemberShipsDetails from "./pages/MemberShipsDetails";
import Updatemembership from "./pages/UpdateMemberShip";
import ManageJamiyaMembers from "./pages/ManageJamiyaMembers";
import Memberships from "./pages/Memberships";

import Cycles from "./pages/Cycles";
import CycleDetails from "./pages/CycleDetails";

import AllAnnouncements from "./pages/AllAnnouncments";
import CreateAnnouncement from "./pages/CreateAnnouncement"
import UpdateAnnouncement from "./pages/UpdateAnnouncement";


function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  // 2. Apply theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <Routes>
        {/* Public & Auth */}
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        {/* Jamiyas */}
        <Route path="/jamiyas" element={<ProtectedRoute><AllJamiya /></ProtectedRoute>} />
        <Route path="/jamiyas/create" element={<ProtectedRoute><CreateJamiya /></ProtectedRoute>} />
        <Route path="/jamiyas/:jamiyaId" element={<ProtectedRoute><JamiyaDetails /></ProtectedRoute>} />
        <Route path="/jamiyas/:jamiyaId/edit" element={<ProtectedRoute><UpdateJamiya /></ProtectedRoute>} />
        <Route path="/my-jamiyas" element={<ProtectedRoute><MyJamiyas /></ProtectedRoute>} />

        {/* Memberships */}
        <Route path="/memberships/:membershipId" element={<ProtectedRoute><MemberShipsDetails /></ProtectedRoute>} />
        <Route path="/memberships/:membershipId/edit" element={<ProtectedRoute><Updatemembership /></ProtectedRoute>} />
        <Route path="/memberships" element={<ProtectedRoute><Memberships /></ProtectedRoute>} />

        {/* Cycles */}
        <Route path="/jamiyas/:jamiyaId/cycles" element={<ProtectedRoute><Cycles /></ProtectedRoute>} />
        <Route path="/cycles/:cycleId" element={<ProtectedRoute><CycleDetails /></ProtectedRoute>} />

        {/* Manage Jamiya Members (Organizer only) */}
        <Route path="/jamiyas/:jamiyaId/members" element={<ProtectedRoute><ManageJamiyaMembers /></ProtectedRoute>} />

        {/* Announcements */}
        <Route path="/jamiyas/:jamiyaId/announcements" element={<ProtectedRoute><AllAnnouncements /></ProtectedRoute>} />
        <Route path="/jamiyas/:jamiyaId/announcements/create" element={<ProtectedRoute><CreateAnnouncement /></ProtectedRoute>} />
        <Route path="/jamiyas/:jamiyaId/announcements/:announcementId/edit" element={<ProtectedRoute><UpdateAnnouncement /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
