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

import AllAnnouncements from "./pages/AllAnnouncments";
import CreateAnnouncement from "./pages/CreateAnnouncement"
import UpdateAnnouncement from "./pages/UpdateAnnouncement";


function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* Public & Auth */}
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        {/* Jamiyas */}
        <Route path="/jamiyas" element={<AllJamiya />} />
        <Route path="/jamiyas/create" element={<CreateJamiya />} />
        <Route path="/jamiyas/:jamiyaId" element={<JamiyaDetails />} />
        <Route path="/jamiyas/:jamiyaId/edit" element={<UpdateJamiya />} />
        <Route path="/my-jamiyas" element={<ProtectedRoute><MyJamiyas /></ProtectedRoute>} />

        {/* Memberships */}
        <Route path="/memberships/:membershipId" element={<MemberShipsDetails />} />
        <Route path="/memberships/:membershipId/edit" element={<Updatemembership />} />

        {/* Manage Jamiya Members (Organizer only) */}
        <Route path="/jamiyas/:jamiyaId/members" element={<ProtectedRoute><ManageJamiyaMembers /></ProtectedRoute>} />

        {/* Announcements */}
        <Route path="/jamiyas/:jamiyaId/announcements" element={<AllAnnouncements />} />
        <Route path="/jamiyas/:jamiyaId/announcements/create" element={<CreateAnnouncement />} />
        <Route path="/jamiyas/:jamiyaId/announcements/:announcementId/edit" element={<UpdateAnnouncement />} />
      </Routes>
    </div>
  );
}

export default App;
