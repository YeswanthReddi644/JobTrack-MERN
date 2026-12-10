import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import ApplicationForm from "./pages/ApplicationForm";

function PrivateLayout() {
  return <ProtectedRoute><Layout/></ProtectedRoute>;
}
export default function App() {
  return <AuthProvider><BrowserRouter><Routes>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/register" element={<AuthPage mode="register"/>}/>
    <Route element={<PrivateLayout/>}>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/applications" element={<Applications/>}/>
      <Route path="/applications/new" element={<ApplicationForm/>}/>
      <Route path="/applications/:id/edit" element={<ApplicationForm/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></BrowserRouter></AuthProvider>;
}
