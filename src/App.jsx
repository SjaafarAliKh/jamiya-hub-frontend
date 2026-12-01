import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AllJamiya from "./pages/AllJamiya" ;
import JamiyaDetails from "./pages/JamiyaDetails" ;
import CreateJamiya from "./pages/CreateJamiya" ;
import AllMemberShip from "./pages/AllMemberShip" ;
import MemberShipsDetails from "./pages/MemberShipsDetails" ;
import CreateMemberShip from "./pages/CreateMemberShip" ;
import UpdateJamiya from "./pages/UpdateJamiya";
import Updatemembership from "./pages/UpdateMemberShip" ;
import AllAnnouncements from "./pages/AllAnnouncments" ;
import CreateAnnouncement from "./pages/CreateAnnouncement"
import UpdateAnnouncement from "./pages/UpdateAnnouncement" ;
function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path ="/jamiyas" element={<AllJamiya/>}/>
        <Route path ="/jamiyas/:jamiyaId" element={<JamiyaDetails/>} />
        <Route path ="/jamiyas/create" element={<CreateJamiya/>} />
        <Route path ="/memberships" element={<AllMemberShip/>} />
        <Route path ="/memberships/create" element={<CreateMemberShip/>} />
        <Route path ="/memberships/:membershipId" element={<MemberShipsDetails/>} />
        <Route path ="/jamiyas/:jamiyaId/edit" element={<UpdateJamiya/>} />
        <Route path ="/memberships/:membershipId/edit" element={<Updatemembership/>} />
        <Route path ="/jamiyas/:jamiyaId/announcements" element={<AllAnnouncements/>} />
        <Route path ="/jamiyas/:jamiyaId/announcements/create" element={<CreateAnnouncement/>} />
        <Route path ="/jamiyas/:jamiyaId/announcements/:announcementId/edit" element={<UpdateAnnouncement/>} />

      </Routes>
    </div>
  );
}

export default App;
