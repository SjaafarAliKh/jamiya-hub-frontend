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
      </Routes>
    </div>
  );
}

export default App;
